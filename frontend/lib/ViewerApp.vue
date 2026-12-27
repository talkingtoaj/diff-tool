<template>
  <div ref="root" class="diff-tool-viewer" :class="'diff-tool-viewer--' + theme" tabindex="-1">
    <div class="diff-tool-viewer__toolbar">
      <span class="diff-tool-viewer__count">{{ countText }}</span>
      <button type="button" class="diff-tool-viewer__btn" :disabled="!changes.length" title="Alt+Up" @click="go(-1)">Previous</button>
      <button type="button" class="diff-tool-viewer__btn" :disabled="!changes.length" title="Alt+Down" @click="go(1)">Next</button>
      <span class="diff-tool-viewer__space"></span>
      <label class="diff-tool-viewer__check"><input v-model="words" type="checkbox"> Show changed words</label>
      <button type="button" class="diff-tool-viewer__btn" :disabled="!undoStack.length" title="Ctrl+Z" @click="stepBack">Undo</button>
      <button type="button" class="diff-tool-viewer__btn" :disabled="!redoStack.length" title="Ctrl+Y" @click="stepForward">Redo</button>
      <button type="button" class="diff-tool-viewer__btn" :disabled="!changes.length && allPutBack" @click="setAll">{{ allPutBack ? 'Use all changes' : 'Put everything back' }}</button>
      <button type="button" class="diff-tool-viewer__btn" @click="cancel">{{ labels.cancel }}</button>
      <button type="button" class="diff-tool-viewer__btn diff-tool-viewer__btn--primary" @click="save">{{ labels.save }}</button>
    </div>
    <div class="diff-tool-viewer__heads">
      <div>{{ labels.left }}</div><div></div><div>{{ labels.right }}</div>
    </div>
    <div class="diff-tool-viewer__rows">
      <template v-for="part in parts" :key="part.key">
        <button v-if="part.fold" type="button" class="diff-tool-viewer__fold" @click="opened.add(part.key)">
          Show {{ part.rows.length }} unchanged paragraphs
        </button>
        <div v-for="row in part.fold ? [] : part.rows" v-else :key="row.id" class="diff-tool-viewer__row" :class="{ 'is-changed': row.changed }">
          <div class="diff-tool-viewer__side diff-tool-viewer__side--old">
            <span v-for="piece in row.old" :key="piece.at" :class="{ 'is-change': piece.changed }"><DiffRun v-for="(run, i) in piece.runs" :key="i" :run="run" :marks="marks" /></span>
          </div>
          <div class="diff-tool-viewer__middle">
            <button v-if="row.changed" type="button" class="diff-tool-viewer__arrow" :title="row.putBack ? 'Use the change' : 'Put the old text back'" :aria-label="row.putBack ? 'Use the change' : 'Put the old text back'" @click="toggleRow(row)">{{ row.putBack ? '←' : '→' }}</button>
          </div>
          <textarea v-if="editing === row.id" ref="editor" class="diff-tool-viewer__editor" :value="editText" @input="editText = $event.target.value; fit()" @blur="finishEdit(row)" @keydown.esc.stop.prevent="editing = null"></textarea>
          <div v-else class="diff-tool-viewer__side diff-tool-viewer__side--new" title="Double-click to edit" @dblclick="startEdit(row)">
            <template v-for="piece in row.new" :key="piece.at">
              <span v-if="piece.changed" :id="uid + piece.at" role="button" tabindex="0" class="is-change is-toggle" :class="{ 'is-back': piece.putBack, 'is-here': here === piece.at, 'is-gone': !piece.runs.length }" :title="piece.putBack ? 'Old text kept. Click to use the change.' : 'Click to put the old text back'" @click="onPieceClick($event, piece.at)" @keydown.enter.prevent="toggle([piece.at])"><template v-if="piece.runs.length"><DiffRun v-for="(run, i) in piece.runs" :key="i" :run="run" :marks="marks" /></template><template v-else>removed</template></span>
              <span v-else><DiffRun v-for="(run, i) in piece.runs" :key="i" :run="run" :marks="marks" /></span>
            </template>
          </div>
        </div>
      </template>
      <p v-if="!changes.length" class="diff-tool-viewer__none">The two texts are the same.</p>
    </div>
  </div>
</template>

<script>
import { h, markRaw } from 'vue';
import { runs, tokens, trimEnd, wordChanges } from './text.js';

const DiffRun = markRaw({
  props: { run: Object, marks: Object },
  render() {
    const { run } = this;
    const look = run.mark && (this.marks[run.mark.kind] || {});
    if (run.note) {
      return h('span', { class: ['diff-tool-viewer__note', { 'is-word': run.changed }], style: { '--mark': look.color } }, `${look.label || run.mark.kind}: ${run.text}`);
    }
    return h('span', {
      class: { 'is-word': run.changed || run.mark?.changed, 'diff-tool-viewer__mark': run.mark },
      style: look ? { '--mark': look.color } : null,
      title: run.mark ? [look.label || run.mark.kind, run.mark.comment].filter(Boolean).join(': ') : null,
    }, run.text);
  },
});

let viewers = 0;
const sentencesOf = (text) => (text.trim() ? [text.trim()] : []);

export default {
  name: 'ViewerApp',
  components: { DiffRun },
  props: {
    initialBlocks: { type: Array, default: () => [] },
    labels: { type: Object, required: true },
    highlightLevel: { type: String, default: 'word' },
    theme: { type: String, default: 'light' },
    marks: { type: Object, default: () => ({}) },
    context: { type: Number, default: 1 },
    onSave: { type: Function, required: true },
    onCancel: { type: Function, required: true },
    getStateRef: { type: Object, default: null },
  },
  data() {
    const blocks = this.initialBlocks.map((b, i) => ({
      ...b,
      row: b.row ?? i,
      old: b.original_text ?? (b.original_sentences || []).join('\n\n') + '\n\n',
      new: b.modified_text ?? (b.modified_sentences || []).join('\n\n') + '\n\n',
    }));
    return {
      blocks,
      now: blocks.map((b) => b.new),
      undoStack: [],
      redoStack: [],
      words: this.highlightLevel !== 'off',
      opened: new Set(),
      here: null,
      editing: null,
      editText: '',
      uid: `diff-tool-${++viewers}-`,
    };
  },
  computed: {
    changes() {
      // What the person typed is a change too, so it can be seen and put back.
      return this.blocks.flatMap((b, i) => (b.old !== b.new || this.now[i] !== b.old ? [i] : []));
    },
    allPutBack() {
      return this.now.every((text, i) => text === this.blocks[i].old);
    },
    countText() {
      const back = this.changes.filter((i) => this.now[i] === this.blocks[i].old).length;
      const total = this.changes.length;
      return `${total} ${total === 1 ? 'change' : 'changes'}${back ? `, ${back} put back` : ''}`;
    },
    rows() {
      const groups = new Map();
      this.blocks.forEach((b, at) => {
        if (!groups.has(b.row)) groups.set(b.row, []);
        groups.get(b.row).push(at);
      });
      let openOld = null;
      let openNew = null;
      const plain = (text) => tokens(text).map((t) => ({ text: t, changed: false }));
      return [...groups].map(([id, ats]) => {
        const row = { id, ats, old: [], new: [], changed: false, putBack: true };
        ats.forEach((at) => {
          const block = this.blocks[at];
          const now = this.now[at];
          const changed = block.old !== block.new || now !== block.old;
          const putBack = changed && now === block.old;
          const diff = this.words && changed && !putBack ? wordChanges(block.old, now) : { old: plain(block.old), new: plain(now) };
          const left = runs(diff.old, openOld);
          const right = runs(diff.new, openNew);
          openOld = left.open;
          openNew = right.open;
          row.old.push({ at, changed, runs: left.runs });
          row.new.push({ at, changed, putBack, runs: right.runs });
          if (changed) {
            row.changed = true;
            row.putBack = row.putBack && putBack;
          }
        });
        // When blank space is all that changed, it has to stay in sight.
        const was = ats.map((at) => this.blocks[at].old).join('');
        const other = ats.map((at) => (this.now[at] === this.blocks[at].old ? this.blocks[at].new : this.now[at])).join('');
        if (was === other || was.trimEnd() !== other.trimEnd()) {
          trimEnd(row.old);
          trimEnd(row.new);
        }
        return row;
      });
    },
    parts() {
      const near = this.rows.map((_, i) => this.rows.slice(Math.max(0, i - this.context), i + this.context + 1).some((r) => r.changed));
      const parts = [];
      this.rows.forEach((row, i) => {
        const last = parts[parts.length - 1];
        if (last && last.near === near[i]) last.rows.push(row);
        else parts.push({ key: row.id, near: near[i], rows: [row] });
      });
      return parts.map((p) => ({ ...p, fold: !p.near && p.rows.length > 1 && !this.opened.has(p.key) }));
    },
  },
  created() {
    this.firstClick = null;
  },
  mounted() {
    if (this.getStateRef) {
      this.getStateRef.getBlocks = () => this.result().blocks;
      this.getStateRef.getText = () => this.result().text;
    }
    document.addEventListener('keydown', this.onKeydown);
  },
  beforeUnmount() {
    if (this.getStateRef) {
      this.getStateRef.getBlocks = undefined;
      this.getStateRef.getText = undefined;
    }
    document.removeEventListener('keydown', this.onKeydown);
  },
  methods: {
    onKeydown(e) {
      if (this.editing !== null) return;
      // Leave the host page's own text boxes alone.
      if (!this.$refs.root.contains(e.target) && e.target.closest?.('input, textarea, [contenteditable]')) return;
      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && (key === 'z' || key === 'y')) {
        e.preventDefault();
        if (key === 'y' || e.shiftKey) this.stepForward();
        else this.stepBack();
      } else if (e.altKey && (key === 'arrowdown' || key === 'arrowup')) {
        e.preventDefault();
        this.go(key === 'arrowdown' ? 1 : -1);
      }
    },
    snapshot() {
      return { blocks: this.blocks, now: this.now };
    },
    restore({ blocks, now }) {
      this.blocks = blocks;
      this.now = now;
    },
    change(now, blocks = this.blocks) {
      this.undoStack.push(this.snapshot());
      this.redoStack = [];
      this.restore({ blocks, now });
    },
    stepBack() {
      if (!this.undoStack.length) return;
      this.redoStack.push(this.snapshot());
      this.restore(this.undoStack.pop());
    },
    stepForward() {
      if (!this.redoStack.length) return;
      this.undoStack.push(this.snapshot());
      this.restore(this.redoStack.pop());
    },
    set(ats, putBack) {
      const next = [...this.now];
      ats.forEach((at) => {
        next[at] = putBack ? this.blocks[at].old : this.blocks[at].new;
      });
      this.change(next);
    },
    toggle(ats) {
      this.here = ats[0];
      this.set(ats, this.now[ats[0]] !== this.blocks[ats[0]].old);
    },
    onPieceClick(event, at) {
      // The second click of a double-click opens the editor, and startEdit takes back what the first one did.
      if (event.detail > 1 || window.getSelection?.()?.toString()) return;
      const redo = this.redoStack;
      this.toggle([at]);
      this.firstClick = { redo, depth: this.undoStack.length };
      setTimeout(() => { this.firstClick = null; }, 1000);
    },
    toggleRow(row) {
      this.set(row.ats.filter((at) => this.changes.includes(at)), !row.putBack);
    },
    setAll() {
      this.set([...this.now.keys()], !this.allPutBack);
    },
    go(step) {
      const at = this.changes.indexOf(this.here);
      const next = at < 0 ? (step > 0 ? 0 : this.changes.length - 1) : (at + step + this.changes.length) % this.changes.length;
      this.here = this.changes[next];
      this.$nextTick(() => document.getElementById(this.uid + this.here)?.scrollIntoView({ block: 'center' }));
    },
    startEdit(row) {
      if (this.firstClick?.depth === this.undoStack.length) {
        this.restore(this.undoStack.pop());
        this.redoStack = this.firstClick.redo;
      }
      this.firstClick = null;
      window.getSelection?.()?.removeAllRanges();
      // The blank lines around the paragraph stay out of the box, so typing over everything can't lose them.
      const [, lead, words, trail] = row.ats.map((at) => this.now[at]).join('').match(/^(\s*)([^]*?)(\s*)$/);
      this.editText = words;
      this.around = [lead, trail];
      this.editing = row.id;
      this.$nextTick(() => {
        this.fit();
        this.editorBox()?.focus();
      });
    },
    editorBox() {
      return [this.$refs.editor].flat()[0];
    },
    fit() {
      const box = this.editorBox();
      if (!box) return;
      box.style.height = 'auto';
      box.style.height = `${box.scrollHeight}px`;
    },
    finishEdit(row) {
      if (this.editing !== row.id) return;
      this.editing = null;
      const pieces = row.ats.map((at) => this.now[at]);
      const before = pieces.join('');
      const crlf = before.includes('\r\n'); // a text box turns these into plain line breaks
      let text = this.editText.trim() ? this.around[0] + this.editText + this.around[1] : '';
      text = text.replace(/\r\n?/g, '\n');
      if (text === before.replace(/\r\n?/g, '\n')) return;
      if (crlf) text = text.replace(/\n/g, '\r\n');
      // The edit goes to the pieces it touched, joined into one change, so the rest can still be put back alone.
      let first = 0;
      let last = pieces.length - 1;
      while (first < last && text.startsWith(pieces[first])) text = text.slice(pieces[first++].length);
      while (last > first && text.endsWith(pieces[last])) text = text.slice(0, text.length - pieces[last--].length);
      const from = row.ats[first];
      const count = last - first + 1;
      const part = this.blocks.slice(from, from + count);
      const all = (key) => part.flatMap((b) => b[key] || []);
      const joined = count === 1 ? part[0] : {
        ...part[0],
        type: 'changed',
        old: part.map((b) => b.old).join(''),
        new: part.map((b) => b.new).join(''),
        original_sentences: all('original_sentences'),
        modified_sentences: all('modified_sentences'),
        word_diffs: [],
      };
      const now = [...this.now];
      const blocks = [...this.blocks];
      now.splice(from, count, text);
      blocks.splice(from, count, joined);
      this.here = null;
      this.change(now, blocks);
    },
    result() {
      const blocks = this.blocks.map((b, i) => ({
        type: b.type === 'unchanged' && this.now[i] !== b.old ? 'changed' : b.type,
        row: b.row,
        original_text: b.old,
        modified_text: this.now[i],
        original_sentences: b.original_sentences || sentencesOf(b.old),
        modified_sentences: this.now[i] === b.new ? b.modified_sentences || sentencesOf(b.new) : sentencesOf(this.now[i]),
        original_start: b.original_start ?? i,
        modified_start: b.modified_start ?? i,
      }));
      return { blocks, text: this.now.join('') };
    },
    save() {
      this.onSave(this.result());
    },
    cancel() {
      if (this.undoStack.length && !confirm('Leave without saving what you did here?')) return;
      this.onCancel();
    },
  },
};
</script>
