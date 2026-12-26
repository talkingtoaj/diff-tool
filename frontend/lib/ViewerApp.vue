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
      <button type="button" class="diff-tool-viewer__btn" :disabled="!changes.length" @click="setAll">{{ allPutBack ? 'Use all changes' : 'Put everything back' }}</button>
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
              <span v-if="piece.changed" :id="uid + piece.at" role="button" tabindex="0" class="is-change is-toggle" :class="{ 'is-back': piece.putBack, 'is-here': here === piece.at, 'is-gone': !piece.runs.length }" :title="piece.putBack ? 'Old text kept. Click to use the change.' : 'Click to put the old text back'" @click="toggle([piece.at])" @keydown.enter.prevent="toggle([piece.at])"><template v-if="piece.runs.length"><DiffRun v-for="(run, i) in piece.runs" :key="i" :run="run" :marks="marks" /></template><template v-else>removed</template></span>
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
import { runs, tokens, wordChanges } from './text.js';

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
// What a block says now: the change (null means "as proposed"), the old text, or the person's own words.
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
      return this.blocks.flatMap((b, i) => (b.old !== b.new ? [i] : []));
    },
    allPutBack() {
      return this.changes.every((i) => this.now[i] === this.blocks[i].old);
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
          const changed = block.old !== block.new;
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
    change(next) {
      this.undoStack.push(this.now);
      this.redoStack = [];
      this.now = next;
    },
    stepBack() {
      if (!this.undoStack.length) return;
      this.redoStack.push(this.now);
      this.now = this.undoStack.pop();
    },
    stepForward() {
      if (!this.redoStack.length) return;
      this.undoStack.push(this.now);
      this.now = this.redoStack.pop();
    },
    set(ats, putBack) {
      const next = [...this.now];
      ats.forEach((at) => {
        const { old, new: proposed } = this.blocks[at];
        if (old !== proposed) next[at] = putBack ? old : proposed;
      });
      this.change(next);
    },
    toggle(ats) {
      if (window.getSelection?.()?.toString()) return;
      this.here = ats[0];
      this.set(ats, this.now[ats[0]] !== this.blocks[ats[0]].old);
    },
    toggleRow(row) {
      this.set(row.ats, !row.putBack);
    },
    setAll() {
      this.set(this.changes, !this.allPutBack);
    },
    go(step) {
      const at = this.changes.indexOf(this.here);
      const next = at < 0 ? (step > 0 ? 0 : this.changes.length - 1) : (at + step + this.changes.length) % this.changes.length;
      this.here = this.changes[next];
      this.$nextTick(() => document.getElementById(this.uid + this.here)?.scrollIntoView({ block: 'center' }));
    },
    startEdit(row) {
      window.getSelection?.()?.removeAllRanges();
      this.editText = row.ats.map((at) => this.now[at]).join('');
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
      const before = row.ats.map((at) => this.now[at]).join('');
      if (this.editText === before) return;
      // Give the edit to the smallest run of pieces it touched, so the rest can still be put back alone.
      const pieces = row.ats.map((at) => this.now[at]);
      let text = this.editText;
      let first = 0;
      let last = pieces.length - 1;
      while (first < last && text.startsWith(pieces[first])) text = text.slice(pieces[first++].length);
      while (last > first && text.endsWith(pieces[last])) text = text.slice(0, text.length - pieces[last--].length);
      const next = [...this.now];
      for (let i = first; i <= last; i++) next[row.ats[i]] = i === first ? text : '';
      this.change(next);
    },
    result() {
      const blocks = this.blocks.map((b, i) => ({
        type: b.type,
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
