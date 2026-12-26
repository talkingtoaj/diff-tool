# diff-tool contract (consumers)

This document defines the **canonical block shape** and **reconstruct behavior** so host applications (e.g. markdown-editor-app) can consume diff-tool as a dependency.

## Python package usage

```python
from diff_tool import DiffService

blocks = DiffService.generate_diff(original_text, modified_text)
# blocks: list of block dicts (see Block shape below)

text = DiffService.reconstruct_from_blocks(blocks, side="modified")
# text: str, exactly the modified text that went in
```

## Block shape (canonical)

`DiffService.generate_diff(original: str, modified: str)` returns a list of block dicts. Each block:

| Key                   | Type       | Description |
|-----------------------|------------|-------------|
| `type`                | `str`      | One of: `"unchanged"`, `"changed"`, `"added"`, `"removed"` |
| `row`                 | `int`      | Paragraph number. Blocks of one paragraph share it |
| `original_text`       | `str`      | Exact original text of the block, spaces and line breaks included |
| `modified_text`       | `str`      | Exact modified text of the block |
| `original_sentences`  | `list[str]`| Sentences from original (empty for `added`) |
| `modified_sentences`  | `list[str]`| Sentences from modified (empty for `removed`) |
| `original_start`      | `int`      | Sentence index in original |
| `modified_start`      | `int`      | Sentence index in modified |
| `word_diffs`          | `list`     | Optional; word-level diff for `changed` blocks (host may ignore) |

Consumers send this exact shape (or a superset) back when calling “Save” so that `reconstruct_from_blocks` can rebuild text. If the host allows copy operations that change `original_sentences` / `modified_sentences` per block, the same structure must be used for reconstruction.

Paragraphs are matched first, then sentences inside each pair, so a rewritten paragraph stays next to the old one.

## Reconstruct behavior

- `DiffService.reconstruct_from_blocks(blocks, side="original" | "modified")` returns a single string.
- When every block has `original_text` / `modified_text`, those are joined as they are, so the result is exact. To undo a change, set that block's `modified_text` to its `original_text`. Any mix gives clean paragraphs: pieces that make no sense alone, such as a sentence moved into its own paragraph, come as one block, so one block can span several paragraphs.
- Blocks without them (older consumers) fall back to joining sentences with `"\n\n"`, which loses paragraphs.

## Optional HTTP API (no files)

For HTTP-only consumers, the standalone backend exposes:

- **`POST /api/diff/from-text`**  
  Body: `{ "original": "...", "modified": "..." }`  
  Response: `{ "blocks": [...], "original_text": "...", "modified_text": "..." }`

Hosts that depend on the Python package can compute blocks locally and do not need this endpoint.

---

## Frontend library (embedding the Vue diff viewer)

Build the viewer library from the repo:

```bash
cd frontend && npm install && npm run build:lib
```

Artifacts: `frontend/dist/diff-tool-viewer.js` (ESM), `frontend/dist/diff-tool-viewer.umd.cjs` (UMD), `frontend/dist/style.css`.

### Mount API

Load the JS bundle (and CSS) in your page, then:

```js
const { mount } = DiffTool; // or import { mount } from 'diff-tool-viewer'

const instance = mount(containerElement, {
  blocks,           // from DiffService.generate_diff(original, modified)
  labels: { left: 'Original', right: 'Rewritten', save: 'Save', cancel: 'Cancel' },
  highlightLevel: 'word', // or 'off'
  theme: 'dark',          // or 'light'
  marks: { 'editor-note': { label: 'Editor note', color: '#e0b84c' } }, // how to show <mark class="editor-note"> tags
  context: 1,             // unchanged paragraphs shown around a change, the rest is folded
  onSave(result) {
    // result.text: the exact final text. result.blocks: the same as blocks
  },
  onCancel() {
    // close modal / discard
  },
  getStateRef: {},  // optional: viewer sets getStateRef.getBlocks and getStateRef.getText, for a host with its own buttons
});

// When closing the viewer:
instance.unmount();
```

### SaveResult contract

`onSave` receives `{ blocks, text }`. Use `text`.

### Styling and environment

- All library CSS is namespaced under `.diff-tool-viewer` so host styles do not clash.
- The viewer fills its container, so give that a height.
- Vue is bundled in the library; the host does not need to load Vue.
- Keyboard: Ctrl+Z / Ctrl+Y undo and redo, Alt+Up / Alt+Down move between changes. Click a change to put it back, double-click a paragraph to edit it.
