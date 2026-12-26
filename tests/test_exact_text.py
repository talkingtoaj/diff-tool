"""Applying or undoing changes must never alter anything else, above all where paragraphs start and end."""
import random

import pytest

from diff_tool import DiffService

STORY = ('# One\n\nMara ran. She fell! "Get up," he said. "Now."\n\n'
         '<mark class="editor-note" data-comment="Slow. Too long?">The rain kept on.</mark> Nobody came.\n\n\nEnd; or not.\n')

CASES = [
    ("", ""), ("", "New."), ("Old.", ""), ("One.\n", "One."), ("A.\n\nB.", "A.\n\nB.\n\nC."), ("A.\n\nB.\n\nC.", "A.\n\nC."),
    ("A. B. C.", "A. X. C."), ("A. B.", "A.\n\nB."), ("A.\r\n\r\nB.", "A.\r\n\r\nC."), ("  A.  B.\n", "  A. B.\n"),
    (STORY, STORY.replace("She fell!", "She slipped and fell.")), (STORY, STORY.replace("Nobody came.", "Nobody came. Not one.")),
    (STORY, "Something else entirely."), (STORY, STORY.replace("\n\n\n", "\n\n")),
]


def undo(blocks, chosen):
    """The text after undoing the chosen blocks, the way the viewer does it."""
    return "".join(b["original_text"] if i in chosen else b["modified_text"] for i, b in enumerate(blocks))


@pytest.mark.parametrize("old,new", CASES)
def test_both_sides_come_back_exactly(old, new):
    blocks = DiffService.generate_diff(old, new)
    assert DiffService.reconstruct_from_blocks(blocks, "original") == old
    assert DiffService.reconstruct_from_blocks(blocks, "modified") == new
    assert undo(blocks, set(range(len(blocks)))) == old


def test_random_edits_come_back_exactly():
    rng = random.Random(7)
    pieces = ["He ran.", "She hid!", " ", "\n\n", "\n", "Why?", '"No."', '<mark class="good">Yes. Ok.</mark>', "...", "\t"]
    for _ in range(400):
        old = [rng.choice(pieces) for _ in range(rng.randrange(25))]
        new = [p for p in old if rng.random() > 0.2]
        for _ in range(rng.randrange(4)):
            new.insert(rng.randrange(len(new) + 1), rng.choice(pieces))
        test_both_sides_come_back_exactly("".join(old), "".join(new))


def words_glued(old, new, mixed):
    """Words in the mix that neither text has, so two pieces ran into each other."""
    return set(mixed.split()) - set(old.split()) - set(new.split())


def test_no_mix_runs_pieces_together():
    rng = random.Random(3)
    for _ in range(1500):
        count = iter(range(100))
        def sentence(): return f"S{next(count)}."
        def paragraph(): return " ".join(sentence() for _ in range(rng.randrange(1, 4)))
        old = [paragraph() for _ in range(rng.randrange(1, 5))]
        new = [p for p in old if rng.random() > 0.25]
        for _ in range(rng.randrange(4)):
            at = rng.randrange(len(new) + 1)
            if at < len(new) and " " in new[at] and rng.random() < 0.5:
                new[at] = new[at].replace(" ", "\n\n", 1)
            elif at + 1 < len(new) and rng.random() < 0.5:
                new[at:at + 2] = [new[at] + " " + new[at + 1]]
            else:
                new.insert(at, paragraph())
        old, new = ("\n\n".join(t) + rng.choice(["", "\n"]) for t in (old, new))
        blocks = DiffService.generate_diff(old, new)
        test_both_sides_come_back_exactly(old, new)
        changed = [i for i, b in enumerate(blocks) if b["type"] != "unchanged"]
        for chosen in [{i} for i in changed] + [{i for i in changed if rng.random() < 0.5} for _ in range(4)]:
            mixed = undo(blocks, chosen)
            assert not words_glued(old, new, mixed), (old, new, mixed)
            kept = set(old.split()) & set(new.split())
            assert kept <= set(mixed.split()), (old, new, mixed)
            assert all(mixed.split().count(w) == 1 for w in kept), (old, new, mixed)


@pytest.mark.parametrize("old,new", [
    ("Mara ran home. Nobody came to look.", "Mara ran home.\n\nNobody came to look."),
    ("Mara ran home.\n\nNobody came to look.", "Mara ran home. Nobody came to look."), ("A. B.", "A.\n\nB."),
])
def test_a_split_or_join_is_one_change(old, new):
    assert sum(b["type"] != "unchanged" for b in DiffService.generate_diff(old, new)) == 1


def test_a_sentence_that_moves_and_loses_its_mark_is_one_change():
    old = ('It was late. The rain kept on. <mark class="editor-note" data-comment="New paragraph here">Jon was already gone.'
           '</mark>\n\nThe river was loud.')
    new = "It was late. The rain kept on.\n\nJon was already gone.\n\nThe river was loud."
    assert sum(b["type"] != "unchanged" for b in DiffService.generate_diff(old, new)) == 1


def test_no_mix_tears_a_mark():
    old = '<mark class="editor-note" data-comment="c">One a. Two b. Three c.</mark> The end was near. It came.\n'
    new = "One x. Two b. Three z. The end was near. It went.\n"
    blocks = DiffService.generate_diff(old, new)
    changed = [i for i, b in enumerate(blocks) if b["type"] != "unchanged"]
    assert len(changed) == 2
    for i in changed:
        mixed = undo(blocks, {i})
        assert mixed.count("<mark") == mixed.count("</mark>")


def test_paragraphs_added_at_the_end_come_off_one_by_one():
    blocks = DiffService.generate_diff("A one.", "A one.\n\nB two.\n\nC three.")
    assert undo(blocks, {1}) == "A one.\n\nC three."
    assert undo(blocks, {2}) == "A one.\n\nB two."


def test_undoing_one_change_leaves_the_rest():
    new = STORY.replace("She fell!", "She slipped.").replace("Nobody came.", "Somebody came.")
    blocks = DiffService.generate_diff(STORY, new)
    changed = [i for i, b in enumerate(blocks) if b["type"] != "unchanged"]
    assert len(changed) == 2
    assert undo(blocks, {changed[0]}) == STORY.replace("Nobody came.", "Somebody came.")


def test_undoing_an_added_paragraph_takes_its_blank_line_too():
    blocks = DiffService.generate_diff("One.\n\nTwo.", "One.\n\nTwo.\n\nThree.")
    assert [b["type"] for b in blocks] == ["unchanged", "unchanged", "added"]
    assert blocks[-1]["modified_text"] == "\n\nThree."


def test_a_reworded_paragraph_stays_next_to_the_old_one():
    old = "The dog slept by the fire all night.\n\nMara opened the door."
    new = "A new start came first.\n\nThe dog slept by the cold fire all night.\n\nMara opened the door."
    rows = {}
    for b in DiffService.generate_diff(old, new):
        rows.setdefault(b["row"], []).append(b)
    assert [r[0]["type"] for r in rows.values()] == ["added", "changed", "unchanged"]


def test_a_comment_with_full_stops_is_one_sentence():
    blocks = DiffService.generate_diff(STORY, STORY.replace("Nobody came.", "Nobody."))
    kept = "".join(b["original_text"] for b in blocks if b["type"] == "unchanged")
    assert 'data-comment="Slow. Too long?">The rain kept on.</mark>' in kept


def test_a_big_chapter_is_quick():
    import time
    rng = random.Random(1)
    words = "the a rain door ran cold light Mara never again stone river said".split()
    chapter = [" ".join(rng.choices(words, k=12)) + "." for _ in range(1500)]
    old = "\n\n".join(" ".join(chapter[i:i + 4]) for i in range(0, 1500, 4))
    new = "\n\n".join(" ".join(reversed(chapter[i:i + 4])) for i in range(0, 1500, 4))
    start = time.time()
    blocks = DiffService.generate_diff(old, new)
    assert time.time() - start < 15
    assert DiffService.reconstruct_from_blocks(blocks, "modified") == new
