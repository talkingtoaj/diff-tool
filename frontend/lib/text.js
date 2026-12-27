/** Pure text helpers for the viewer: word diffs, and turning <mark> tags into something to show. */

const TOKEN = /<\/?mark\b[^>]*>|\s+|[\p{L}\p{N}_'’]+|./gsu;

/** Words, spaces and signs, with a whole <mark ...> tag as one piece. Joining them gives the text back. */
export const tokens = (text) => text.match(TOKEN) || [];

/** For each token on both sides: is it part of the change? */
export function wordChanges(oldText, newText) {
  const a = tokens(oldText);
  const b = tokens(newText);
  const oldChanged = a.map(() => true);
  const newChanged = b.map(() => true);
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) {
    oldChanged[start] = newChanged[start] = false;
    start++;
  }
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    oldChanged[--endA] = newChanged[--endB] = false;
  }
  const n = endA - start;
  const m = endB - start;
  if (n && m && n * m <= 4e6) {
    const width = m + 1;
    const best = new Uint32Array((n + 1) * width);
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        best[i * width + j] = a[start + i] === b[start + j]
          ? best[(i + 1) * width + j + 1] + 1
          : Math.max(best[(i + 1) * width + j], best[i * width + j + 1]);
      }
    }
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (a[start + i] === b[start + j]) {
        oldChanged[start + i++] = newChanged[start + j++] = false;
      } else if (best[(i + 1) * width + j] >= best[i * width + j + 1]) i++;
      else j++;
    }
  }
  // A space alone between two changed words reads better as part of the change.
  for (const [list, flags] of [[a, oldChanged], [b, newChanged]]) {
    for (let k = 1; k < list.length - 1; k++) {
      if (!flags[k] && /^\s+$/.test(list[k]) && flags[k - 1] && flags[k + 1]) flags[k] = true;
    }
  }
  return { old: a.map((text, i) => ({ text, changed: oldChanged[i] })), new: b.map((text, i) => ({ text, changed: newChanged[i] })) };
}

const attribute = (tag, name) => {
  const found = tag.match(new RegExp(`${name}="([^"]*)"`));
  return found ? found[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') : '';
};

/**
 * Turn tokens into runs to show. Tags become a colour and a comment. `open` is the mark still open from the
 * piece before, since a mark can start in one sentence and end in another.
 */
export function runs(list, open = null) {
  const out = [];
  for (const { text, changed } of list) {
    if (/^<mark\b/.test(text)) {
      open = { kind: attribute(text, 'class'), comment: attribute(text, 'data-comment'), changed };
      if (open.comment) out.push({ note: true, text: open.comment, changed, mark: open });
      continue;
    }
    if (text === '</mark>') {
      open = null;
      continue;
    }
    const last = out[out.length - 1];
    if (last && !last.note && last.changed === changed && last.mark === open) last.text += text;
    else out.push({ text, changed, mark: open });
  }
  return { runs: out, open };
}

/** Drop the blank lines that end a paragraph, from what is shown only: the rows already stand apart. */
export function trimEnd(pieces) {
  for (const run of pieces.flatMap((piece) => piece.runs).reverse()) {
    if (run.note) return;
    run.text = run.text.trimEnd();
    if (run.text) return;
  }
}
