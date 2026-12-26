import re
from collections import Counter
from difflib import SequenceMatcher
from typing import Dict, List, Optional, Tuple


class DiffService:
    @staticmethod
    def split_into_sentences(text: str) -> List[str]:
        sentences = []
        current = ""

        i = 0
        while i < len(text):
            char = text[i]
            current += char

            if char in '.!?;' and i + 1 < len(text):
                next_char = text[i + 1]
                if next_char in ' \n\t\r':
                    sentences.append(current.strip())
                    current = ""
                    i += 1
                    while i < len(text) and text[i] in ' \n\t\r':
                        i += 1
                    continue

            i += 1

        if current.strip():
            sentences.append(current.strip())

        return [s for s in sentences if s]

    @staticmethod
    def split_into_words(text: str) -> List[str]:
        words = []
        current = ""

        for char in text:
            if char.isspace() or char in '.,;:!?()[]{}"\'-':
                if current:
                    words.append(current)
                    current = ""
                if char not in ' \t\n\r':
                    words.append(char)
            else:
                current += char

        if current:
            words.append(current)

        return words

    @staticmethod
    def get_word_diff(original: str, modified: str) -> List[Dict]:
        original_words = DiffService.split_into_words(original)
        modified_words = DiffService.split_into_words(modified)

        matcher = SequenceMatcher(None, original_words, modified_words)
        opcodes = matcher.get_opcodes()

        word_diffs = []
        for tag, i1, i2, j1, j2 in opcodes:
            words = {
                'type': tag,
                'original': original_words[i1:i2],
                'modified': modified_words[j1:j2]
            }
            word_diffs.append(words)

        return word_diffs

    @staticmethod
    def _split_paragraphs(text: str) -> List[Tuple[str, str]]:
        """(body, line breaks after it) pairs. Joining every pair gives back the exact text."""
        pieces = re.split(r'((?:[ \t\r]*\n)+)', text)
        pairs = [(pieces[i], pieces[i + 1] if i + 1 < len(pieces) else '') for i in range(0, len(pieces), 2)]
        return [p for p in pairs if p[0] or p[1]]

    @staticmethod
    def _split_tokens(body: str) -> List[str]:
        """Sentences and the spaces between them. Joining them gives back the exact text.

        A full stop inside a tag, such as a comment in <mark data-comment="...">, does not end a sentence.
        """
        tokens, start = [], 0
        for m in re.finditer(r'<[^<>]*>|[.!?;…]+["\'”’)\]*_]*(?:</mark>)?(\s+)', body):
            if m.group(1) is None:
                continue
            tokens += [body[start:m.start(1)], m.group(1)]
            start = m.end()
        if start < len(body):
            tokens.append(body[start:])
        return tokens

    @staticmethod
    def _pair_paragraphs(old: List[str], new: List[str]) -> List[Tuple[Optional[int], Optional[int]]]:
        """Match each old paragraph with the new one it became. None marks one that was added or removed."""
        n, m = len(old), len(new)
        if n * m > 40000:
            both = min(n, m)
            return ([(i, i) for i in range(both)] + [(i, None) for i in range(both, n)]
                    + [(None, j) for j in range(both, m)])
        bags = [[Counter(re.findall(r'\w+', re.sub(r'<[^<>]*>', '', t).lower())) for t in side] for side in (old, new)]

        def score(i: int, j: int) -> float:
            a, b = bags[0][i], bags[1][j]
            total = sum(a.values()) + sum(b.values())
            alike = 2 * sum((a & b).values()) / total if total else float(old[i] == new[j])
            return alike if alike >= 0.3 or n == m == 1 else -1.0

        best = [[0.0] * (m + 1) for _ in range(n + 1)]
        step = [[''] * (m + 1) for _ in range(n + 1)]
        for i in range(n - 1, -1, -1):
            for j in range(m - 1, -1, -1):
                alike = score(i, j)
                options = [(best[i + 1][j], 'old'), (best[i][j + 1], 'new')]
                if alike >= 0:
                    options.append((best[i + 1][j + 1] + alike + 1e-6, 'pair'))
                best[i][j], step[i][j] = max(options)
        pairs: List[Tuple[Optional[int], Optional[int]]] = []
        i = j = 0
        while i < n and j < m:
            if step[i][j] == 'pair':
                pairs.append((i, j))
                i, j = i + 1, j + 1
            elif step[i][j] == 'old':
                pairs.append((i, None))
                i += 1
            else:
                pairs.append((None, j))
                j += 1
        if not any(None not in pair for pair in pairs):  # nothing alike, so show old and new in order
            pairs, i, j = [(k, k) for k in range(min(n, m))], min(n, m), min(n, m)
        return pairs + [(k, None) for k in range(i, n)] + [(None, k) for k in range(j, m)]

    @staticmethod
    def _sentence_hunks(old: str, new: str) -> List[List[str]]:
        """[old piece, new piece] lists for one paragraph. Changes with only a space between them are joined."""
        a, b = DiffService._split_tokens(old), DiffService._split_tokens(new)
        hunks: List[List[str]] = []
        for tag, i1, i2, j1, j2 in SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
            piece = [''.join(a[i1:i2]), ''.join(b[j1:j2])]
            if tag == 'equal' and hunks and not piece[0].strip():
                hunks[-1] = [hunks[-1][0] + piece[0], hunks[-1][1] + piece[1]]
            elif tag != 'equal' and hunks and hunks[-1][0] != hunks[-1][1]:
                hunks[-1] = [hunks[-1][0] + piece[0], hunks[-1][1] + piece[1]]
            else:
                hunks.append(piece)
        return hunks

    @staticmethod
    def _rows(original: str, modified: str) -> List[List[List[str]]]:
        """One row per paragraph, each a list of [old piece, new piece]."""
        old, new = DiffService._split_paragraphs(original), DiffService._split_paragraphs(modified)
        pairs: List[Tuple[Optional[int], Optional[int]]] = []
        matcher = SequenceMatcher(None, [p[0] for p in old], [p[0] for p in new], autojunk=False)
        for tag, i1, i2, j1, j2 in matcher.get_opcodes():
            if tag == 'equal':
                pairs += zip(range(i1, i2), range(j1, j2))
            else:
                pairs += [(None if i is None else i + i1, None if j is None else j + j1) for i, j in
                          DiffService._pair_paragraphs([p[0] for p in old[i1:i2]], [p[0] for p in new[j1:j2]])]

        rows: List[List[List[str]]] = []
        carry = ['', '']  # a paragraph break that belongs with the paragraph added or removed after it
        for at, (i, j) in enumerate(pairs):
            (old_body, old_gap), (new_body, new_gap) = old[i] if i is not None else ('', ''), new[j] if j is not None else ('', '')
            before_solo = at + 1 < len(pairs) and None in pairs[at + 1]
            if i is None or j is None:
                row = [[carry[0] + old_body, carry[1] + new_body]]
                if carry != ['', ''] and before_solo:
                    carry = [old_gap, new_gap]
                else:
                    row[0] = [row[0][0] + old_gap, row[0][1] + new_gap]
                    carry = ['', '']
                rows.append(row)
                continue
            row = DiffService._sentence_hunks(old_body, new_body)
            if old_gap == new_gap:
                if row and row[-1][0] == row[-1][1]:
                    row[-1] = [row[-1][0] + old_gap, row[-1][1] + new_gap]
                else:
                    row.append([old_gap, new_gap])
            elif before_solo:
                carry = [old_gap, new_gap]
            else:
                row.append([old_gap, new_gap])
            rows.append([h for h in row if h != ['', '']])
        return DiffService._link([r for r in rows if r])

    @staticmethod
    def _link(rows: List[List[List[str]]]) -> List[List[List[str]]]:
        """Join pieces that make no sense undone alone, so any mix of old and new pieces is clean.

        That is the two ends of a <mark>, a sentence that moved to the paragraph next to it (a split or a join),
        or two pieces that would run into each other once the ones between them are gone.
        """
        blocks = [[number, old, new] for number, row in enumerate(rows) for old, new in row]

        def join(first: int, last: int) -> None:
            part = blocks[first:last + 1]
            top, bottom = part[0][0], part[-1][0]
            blocks[first:last + 1] = [[top, ''.join(p[1] for p in part), ''.join(p[2] for p in part)]]
            for block in blocks:
                if top <= block[0] <= bottom:
                    block[0] = top

        def torn_mark() -> Optional[Tuple[int, int]]:
            """A mark that starts in one block and ends in another, where only one of the two could be undone."""
            for side in (1, 2):
                opened = None
                for at, block in enumerate(blocks):
                    for tag in re.findall(r'<mark\b[^>]*>|</mark>', block[side]):
                        if tag != '</mark>':
                            opened = at
                        elif opened is not None:
                            if opened < at and any(blocks[k][1] != blocks[k][2] for k in (opened, at)):
                                return opened, at
                            opened = None
            return None

        while torn := torn_mark():
            join(*torn)

        two_sided = {number for number, old, new in blocks if old.strip() and new.strip()}

        def moved() -> List[List]:
            """[old sentences only, new sentences only] of each block, whatever marks they are in."""
            def plain(text: str) -> str:
                return re.sub(r'</?mark\b[^>]*>', '', text).strip()

            sides = [[{plain(t) for t in DiffService._split_tokens(text.strip()) if plain(t)} for text in block[1:]]
                     if block[1] != block[2] else [set(), set()] for block in blocks]
            return [[old - new, new - old] for old, new in sides]

        lost_and_new, x = moved(), 0
        while x < len(blocks):
            last, near = x, True
            for y in range(x + 1, len(blocks)):
                row_x, row_y = blocks[x][0], blocks[y][0]
                between = blocks[y - 1][0]
                if row_x < between < row_y and between in two_sided:
                    near = False  # past a paragraph that was kept, only a long sentence is surely the same one
                    if all(b[1] == b[2] for b in blocks if b[0] == between):
                        break
                if row_x != row_y and not {row_x, row_y} & two_sided:
                    continue
                (lost, new), (lost_y, new_y) = lost_and_new[x], lost_and_new[y]
                shared = lost & new_y | new & lost_y
                if shared and (near or any(len(s.split()) >= 4 for s in shared)):
                    last = y
            if last > x:
                join(x, last)
                two_sided.add(blocks[x][0])
                lost_and_new = moved()
            else:
                x += 1

        def clash(x: int, y: int) -> bool:
            for left in blocks[x][1:]:
                for right in blocks[y][1:]:
                    if not left or not right:
                        continue
                    if not left[-1].isspace() and not right[0].isspace():
                        return True
                    if blocks[x][0] != blocks[y][0] and '\n' not in (re.search(r'\s*$', left)[0] + re.match(r'\s*', right)[0]):
                        return True
            return False

        x = 0
        while x < len(blocks):
            y = x + 1
            while y < len(blocks) and not clash(x, y) and '' in blocks[y][1:]:
                y += 1
            if y < len(blocks) and clash(x, y):
                join(x, max(x + 1, y - 1))
                x = max(0, x - 1)
                while x and '' in blocks[x][1:]:
                    x -= 1
            else:
                x += 1

        linked: Dict[int, List[List[str]]] = {}
        for number, old, new in blocks:
            linked.setdefault(number, []).append([old, new])
        return list(linked.values())

    @staticmethod
    def generate_diff(original: str, modified: str) -> List[Dict]:
        """Blocks in reading order. Joining every `original_text` or `modified_text` gives the exact input back."""
        blocks = []
        original_at = modified_at = 0
        for row_number, row in enumerate(DiffService._rows(original, modified)):
            for old, new in row:
                old_sentences = DiffService.split_into_sentences(old)
                new_sentences = DiffService.split_into_sentences(new)
                kind = ('unchanged' if old == new else 'added' if not old.strip() and new.strip()
                        else 'removed' if old.strip() and not new.strip() else 'changed')
                blocks.append({
                    "type": kind,
                    "row": row_number,
                    "original_text": old,
                    "modified_text": new,
                    "original_sentences": old_sentences,
                    "modified_sentences": new_sentences,
                    "original_start": original_at,
                    "modified_start": modified_at,
                    "word_diffs": DiffService.get_word_diff(old, new) if kind == 'changed' else [],
                })
                original_at += len(old_sentences)
                modified_at += len(new_sentences)
        return blocks

    @staticmethod
    def reconstruct_from_blocks(blocks: List[Dict], side: str = 'modified') -> str:
        """Rebuild one side. Blocks that carry their exact text keep every paragraph as it was."""
        side = 'original' if side == 'original' else 'modified'
        if all(block.get(f'{side}_text') is not None for block in blocks):
            return ''.join(block[f'{side}_text'] for block in blocks)
        return '\n\n'.join(sentence for block in blocks for sentence in block[f'{side}_sentences'])
