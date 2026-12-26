/**
 * diff-tool-viewer library entry.
 * Host apps: load the JS and CSS, then call DiffTool.mount(container, options).
 */
import { createApp } from 'vue';
import ViewerApp from './ViewerApp.vue';
import './viewer.css';

/**
 * Mount the diff viewer into a DOM container.
 *
 * @param {HTMLElement} container - Element to mount the viewer into (e.g. modal body).
 * @param {object} options - Configuration and callbacks.
 * @param {Array} options.blocks - Block list from DiffService.generate_diff (see CONTRACT.md).
 * @param {{ left?: string, right?: string, save?: string, cancel?: string }} [options.labels] - Column and button words.
 * @param {'off'|'word'} [options.highlightLevel='word'] - Start with changed words shown or not.
 * @param {'light'|'dark'} [options.theme='light']
 * @param {Object<string, { label?: string, color?: string }>} [options.marks] - How to show <mark class="..."> tags, by class.
 * @param {number} [options.context=1] - Unchanged paragraphs to show around each change. The rest is folded.
 * @param {(result: { blocks: Array, text: string }) => void} options.onSave - Called when the user clicks Save. `text` is the exact final text.
 * @param {() => void} options.onCancel - Called when user clicks Cancel.
 * @param {{ getBlocks?: () => Array, getText?: () => string }} [options.getStateRef] - If provided, the viewer will set getStateRef.getBlocks = () => current blocks (same shape as onSave). Host can call getStateRef.getBlocks() when applying (e.g. host "Apply" button) to get current state including user copy/undo edits.
 * @returns {{ unmount: () => void }} - Call unmount() when closing the viewer (e.g. when closing the modal).
 */
export function mount(container, options) {
  const app = createApp(ViewerApp, {
    initialBlocks: options.blocks || [],
    labels: { left: 'Original', right: 'Modified', save: 'Save', cancel: 'Cancel', ...options.labels },
    highlightLevel: options.highlightLevel ?? 'word',
    theme: options.theme ?? 'light',
    marks: options.marks ?? {},
    context: options.context ?? 1,
    onSave: options.onSave,
    onCancel: options.onCancel,
    getStateRef: options.getStateRef ?? null,
  });
  app.mount(container);
  return {
    unmount() {
      app.unmount();
    },
  };
}

// For script-tag usage: window.DiffTool = { mount } (named export)
