import { LitElement, html, nothing, svg } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import { fileUploadStyles } from './file-upload.styles.js';

export type FileUploadStatus = 'queued' | 'uploading' | 'done' | 'error';
export type FileUploadRejectReason = 'type' | 'size' | 'limit' | 'duplicate';

/** One picked file and its upload state, as the component shows it. */
export interface FileUploadEntry {
  file: File;
  status: FileUploadStatus;
  /** 0–100 while uploading, `null` before the upload starts */
  progress: number | null;
  /** Message shown for this file when `status` is `error` */
  error?: string;
}

/** Texts the component writes itself. Override for Czech / Slovak. */
export interface FileUploadLabels {
  queued: string;
  done: string;
  error: string;
  remove: string;
  /** `{name}` and `{max}` are replaced */
  tooLarge: string;
  /** `{name}` and `{type}` are replaced */
  wrongType: string;
  /** `{max}` is replaced */
  limit: string;
  /** `{name}` is replaced */
  duplicate: string;
}

const DEFAULT_LABELS: FileUploadLabels = {
  queued: 'Queued',
  done: 'Done',
  error: 'Error',
  remove: 'Remove',
  tooLarge: 'The file "{name}" is larger than the allowed {max}.',
  wrongType: 'The file type "{type}" of "{name}" is not allowed.',
  limit: 'You can upload at most {max} files.',
  duplicate: 'The file "{name}" is already added.',
};

const IMAGE_PREVIEW_TYPES = /^image\/(jpeg|png|gif|webp|avif|svg\+xml|bmp)$/;

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['kB', 'MB', 'GB'];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${Math.round(value * 10) / 10} ${units[unit]}`;
};

const fill = (template: string, values: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);

/** Does `file` match an `accept` list (`image/*`, `.pdf`, `application/pdf` …)? */
const matchesAccept = (file: File, accept: string): boolean => {
  const rules = accept.split(',').map(r => r.trim().toLowerCase()).filter(Boolean);
  if (rules.length === 0) return true;
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return rules.some(rule => {
    if (rule.startsWith('.')) return name.endsWith(rule);
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
};

const iconFrames = svg`
  <path d="M17.85 16.48l-1.46-1.9a.74.74 0 0 0-1.21 0l-2.05 2.69c-.2.25-.23.52-.09.8.14.28.37.42.7.42h10.23c.33 0 .56-.14.7-.42.14-.28.1-.55-.1-.8l-3.05-3.99a.74.74 0 0 0-1.21 0l-2.46 3.2zM10.95 24.09c-.84 0-1.56-.3-2.15-.89a2.92 2.92 0 0 1-.89-2.15V5.25c0-.84.3-1.56.89-2.15.59-.59 1.31-.89 2.15-.89h15.8c.84 0 1.56.3 2.15.89.59.59.89 1.31.89 2.15v15.8c0 .84-.3 1.56-.89 2.15-.59.59-1.31.89-2.15.89h-15.8zm0-3.04h15.8V5.25h-15.8v15.8zM5.25 29.79c-.84 0-1.56-.3-2.15-.89a2.92 2.92 0 0 1-.89-2.15V9.43c0-.43.15-.79.44-1.08.29-.29.65-.44 1.08-.44.43 0 .79.15 1.08.44.29.29.44.65.44 1.08v17.32h17.32c.43 0 .79.15 1.08.44.29.29.44.65.44 1.08 0 .43-.15.79-.44 1.08-.29.29-.65.44-1.08.44H5.25z" fill="currentColor"/>
`;

const iconDocument = svg`
  <path d="M8 2.5h10.5L25 9v20.5H8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
  <path d="M18 2.5V9.5h7M12 16h9M12 20h9M12 24h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
`;

const iconRemove = svg`
  <path fill-rule="evenodd" clip-rule="evenodd" d="M23.23 12.16c0 6.29-5.1 11.39-11.4 11.39-6.3 0-11.41-5.1-11.41-11.39C.42 5.87 5.53.76 11.83.76c6.3 0 11.4 5.11 11.4 11.4zm-6.8 2.87l-2.88-2.87 2.88-2.88a1.22 1.22 0 0 0-1.73-1.72l-2.87 2.87-2.88-2.87a1.22 1.22 0 0 0-1.73 1.72l2.88 2.88-2.88 2.87a1.22 1.22 0 0 0 1.73 1.73l2.88-2.88 2.87 2.88a1.22 1.22 0 0 0 1.73-1.73z" fill="currentColor"/>
`;

/**
 * Mini*S File Upload
 *
 * Production's "new" multiupload dropzone (slevomat `_multiupload-new.styl`):
 * a dashed drop area that opens the file picker on click and takes files
 * dragged onto it, followed by a thumbnail grid with a progress overlay and
 * a remove button per file.
 *
 * **The component never uploads anything.** It validates (`accept`,
 * `max-size`, `max-files`, duplicates), shows the files and fires events;
 * the app does the transport and reports back with `setProgress()`,
 * `setDone()` and `setError()`.
 *
 * Form-associated via ElementInternals: inside a `<form>` with a `name`, it
 * submits every file under that name (like `<input type="file" multiple>`),
 * resets with the form, follows `<fieldset disabled>` and reports
 * `valueMissing` when `required` and empty.
 *
 * @slot hint - Additional info under the title (formats, limits)
 * @slot limit - Shown instead of the active dropzone once `max-files` is reached
 *
 * @fires files-added - Accepted files were picked or dropped. `detail: { files: File[] }`
 * @fires file-rejected - A file was refused. `detail: { file: File, reason: 'type' | 'size' | 'limit' | 'duplicate', message: string }`
 * @fires file-removed - The user removed a file. `detail: { file: File }`
 * @fires change - The file list changed (added or removed). `detail: { files: File[] }`
 *
 * @csspart dropzone - The clickable drop area
 * @csspart files - The thumbnail grid
 *
 * @example
 * ```html
 * <minis-file-upload name="photos" accept="image/jpeg,image/png" multiple max-files="6">
 *   <span slot="hint">PNG or JPG, up to 6 photos.</span>
 * </minis-file-upload>
 * ```
 */
@customElement('minis-file-upload')
export class MinisFileUpload extends LitElement {
  static styles = fileUploadStyles;
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  /** Form field name (set as an attribute for form submission) */
  @property({ type: String, reflect: true })
  name?: string;

  /** Accepted types, as on `<input type="file">` (`image/*`, `.pdf`, `application/pdf`) */
  @property({ type: String })
  accept = '';

  /** Allow more than one file. Without it the grid shows one large square tile. */
  @property({ type: Boolean, reflect: true })
  multiple = false;

  /** Maximum number of files (default: unlimited with `multiple`, 1 without) */
  @property({ type: Number, attribute: 'max-files' })
  maxFiles?: number;

  /** Maximum size of one file in bytes */
  @property({ type: Number, attribute: 'max-size' })
  maxSize?: number;

  /** Disabled — no picking, no dropping, no removing */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** At least one file is required for the form to be valid */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Bold link-coloured action text (all widths) */
  @property({ type: String })
  label = 'Upload files';

  /** Full title from 600px of component width. `{action}` is replaced by `label`. */
  @property({ type: String, attribute: 'long-label' })
  longLabel = '{action} or drag them into this area.';

  /** Text shown while files are dragged over the component */
  @property({ type: String, attribute: 'drop-label' })
  dropLabel = 'Drop the files here';

  /** Texts the component writes itself (status, remove, rejection messages) */
  @property({ attribute: false })
  labels: Partial<FileUploadLabels> = {};

  /** Set while files are dragged over the component */
  @property({ type: Boolean, reflect: true })
  dragging = false;

  @state() private _entries: FileUploadEntry[] = [];
  /** Messages under the dropzone. Rejections vanish after 5 s (as in production); upload errors stay while their file does. */
  @state() private _errors: { message: string; file?: File }[] = [];
  @state() private _hasHint = false;
  @state() private _hasLimit = false;

  private _internals = this.attachInternals();
  private _previews = new WeakMap<File, string>();
  private _dragDepth = 0;

  // ── Public API ─────────────────────────────────────────────────────────

  /** The picked files, in order */
  get files(): File[] {
    return this._entries.map(e => e.file);
  }

  /** The picked files with their upload state (copies — change them with the methods below) */
  get entries(): FileUploadEntry[] {
    return this._entries.map(e => ({ ...e }));
  }

  /** The form this control belongs to */
  get form(): HTMLFormElement | null {
    return this._internals.form;
  }

  get validity(): ValidityState {
    return this._internals.validity;
  }

  get validationMessage(): string {
    return this._internals.validationMessage;
  }

  checkValidity(): boolean {
    return this._internals.checkValidity();
  }

  reportValidity(): boolean {
    return this._internals.reportValidity();
  }

  /** Set upload progress 0–100 for a file. 100 marks it done. */
  setProgress(file: File, progress: number) {
    const value = Math.max(0, Math.min(100, Math.round(progress)));
    this._update(file, value >= 100
      ? { status: 'done', progress: 100 }
      : { status: 'uploading', progress: value });
  }

  /** Mark a file as uploaded (the progress overlay disappears) */
  setDone(file: File) {
    this._update(file, { status: 'done', progress: 100 });
  }

  /** Mark a file as failed. The message is listed under the dropzone. */
  setError(file: File, message?: string) {
    this._update(file, { status: 'error', error: message });
    if (message) this._errors = [...this._errors, { message, file }];
  }

  /** Add files programmatically (validated like a pick) */
  addFiles(files: Iterable<File>) {
    this._addFiles(Array.from(files));
  }

  /** Remove one file (fires no `file-removed`; that is for user removals) */
  removeFile(file: File) {
    this._removeEntry(file, false);
  }

  /** Remove every file and message */
  clear() {
    this._entries.forEach(e => this._revokePreview(e.file));
    this._entries = [];
    this._errors = [];
  }

  /** Called by the browser on `form.reset()` */
  formResetCallback() {
    this.clear();
  }

  /** Called by the browser when an ancestor `<fieldset>` is (un)disabled */
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  // ── Lifecycle ──────────────────────────────────────────────────────────

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('dragenter', this._onDragEnter);
    this.addEventListener('dragover', this._onDragOver);
    this.addEventListener('dragleave', this._onDragLeave);
    this.addEventListener('drop', this._onDrop);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('dragenter', this._onDragEnter);
    this.removeEventListener('dragover', this._onDragOver);
    this.removeEventListener('dragleave', this._onDragLeave);
    this.removeEventListener('drop', this._onDrop);
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has('_entries') || changed.has('name') || changed.has('required')) {
      this._syncForm();
    }
  }

  // ── Internals ──────────────────────────────────────────────────────────

  private get _labels(): FileUploadLabels {
    return { ...DEFAULT_LABELS, ...this.labels };
  }

  private get _limit(): number {
    if (this.maxFiles !== undefined && this.maxFiles > 0) return this.maxFiles;
    return this.multiple ? Infinity : 1;
  }

  private get _isFull(): boolean {
    return this._entries.length >= this._limit;
  }

  private _syncForm() {
    const files = this.files;
    if (this.name && files.length > 0) {
      const data = new FormData();
      files.forEach(f => data.append(this.name!, f, f.name));
      this._internals.setFormValue(data);
    } else {
      this._internals.setFormValue(null);
    }
    const input = this.renderRoot?.querySelector('input');
    if (this.required && files.length === 0) {
      this._internals.setValidity({ valueMissing: true }, 'Select a file.', input ?? undefined);
    } else {
      this._internals.setValidity({});
    }
  }

  private _update(file: File, patch: Partial<FileUploadEntry>) {
    const index = this._entries.findIndex(e => e.file === file);
    if (index === -1) return;
    const next = [...this._entries];
    next[index] = { ...next[index], ...patch };
    this._entries = next;
  }

  private _reject(file: File, reason: FileUploadRejectReason, message: string) {
    const item = { message };
    this._errors = [...this._errors, item];
    window.setTimeout(() => {
      this._errors = this._errors.filter(e => e !== item);
    }, 5000);
    this.dispatchEvent(new CustomEvent('file-rejected', {
      bubbles: true,
      composed: true,
      detail: { file, reason, message },
    }));
  }

  private _addFiles(picked: File[]) {
    if (this.disabled || picked.length === 0) return;
    const labels = this._labels;
    const accepted: File[] = [];
    const isSame = (a: File, b: File) =>
      a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

    // Without `multiple`, a new pick replaces the single file.
    if (!this.multiple && this._limit === 1 && this._entries.length > 0 && picked.length > 0) {
      this._entries.forEach(e => this._revokePreview(e.file));
      this._entries = [];
    }

    for (const file of this.multiple ? picked : picked.slice(0, 1)) {
      if (this.accept && !matchesAccept(file, this.accept)) {
        this._reject(file, 'type', fill(labels.wrongType, { name: file.name, type: file.type || file.name.split('.').pop() || '?' }));
        continue;
      }
      if (this.maxSize && file.size > this.maxSize) {
        this._reject(file, 'size', fill(labels.tooLarge, { name: file.name, max: formatBytes(this.maxSize) }));
        continue;
      }
      if ([...this._entries.map(e => e.file), ...accepted].some(f => isSame(f, file))) {
        this._reject(file, 'duplicate', fill(labels.duplicate, { name: file.name }));
        continue;
      }
      if (this._entries.length + accepted.length >= this._limit) {
        this._reject(file, 'limit', fill(labels.limit, { max: String(this._limit) }));
        continue;
      }
      accepted.push(file);
    }

    if (accepted.length === 0) return;
    this._entries = [
      ...this._entries,
      ...accepted.map(file => ({ file, status: 'queued' as const, progress: null })),
    ];
    this.dispatchEvent(new CustomEvent('files-added', {
      bubbles: true,
      composed: true,
      detail: { files: accepted },
    }));
    this._emitChange();
  }

  private _removeEntry(file: File, byUser: boolean) {
    if (!this._entries.some(e => e.file === file)) return;
    this._revokePreview(file);
    this._entries = this._entries.filter(e => e.file !== file);
    this._errors = this._errors.filter(e => e.file !== file);
    if (byUser) {
      this.dispatchEvent(new CustomEvent('file-removed', {
        bubbles: true,
        composed: true,
        detail: { file },
      }));
      this._emitChange();
      // Keep focus inside the component after the tile disappears.
      this.updateComplete.then(() => {
        const next = this.renderRoot.querySelector<HTMLElement>('.remove') ??
          this.renderRoot.querySelector<HTMLElement>('input');
        next?.focus();
      });
    }
  }

  private _emitChange() {
    this.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      composed: true,
      detail: { files: this.files },
    }));
  }

  private _preview(file: File): string | null {
    if (!IMAGE_PREVIEW_TYPES.test(file.type)) return null;
    let url = this._previews.get(file);
    if (!url && typeof URL.createObjectURL === 'function') {
      url = URL.createObjectURL(file);
      this._previews.set(file, url);
    }
    return url ?? null;
  }

  private _revokePreview(file: File) {
    const url = this._previews.get(file);
    if (url) {
      URL.revokeObjectURL(url);
      this._previews.delete(file);
    }
  }

  private _onInputChange = (e: Event) => {
    const input = e.target as HTMLInputElement;
    // The native change event doesn't cross the shadow root; ours replaces it.
    e.stopPropagation();
    this._addFiles(Array.from(input.files ?? []));
    input.value = '';
  };

  private _hasFiles(e: DragEvent): boolean {
    return !!e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files');
  }

  private _onDragEnter = (e: DragEvent) => {
    if (this.disabled || this._isFull || !this._hasFiles(e)) return;
    e.preventDefault();
    this._dragDepth++;
    this.dragging = true;
  };

  private _onDragOver = (e: DragEvent) => {
    if (this.disabled || this._isFull || !this._hasFiles(e)) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
  };

  private _onDragLeave = () => {
    if (!this.dragging) return;
    this._dragDepth = Math.max(0, this._dragDepth - 1);
    if (this._dragDepth === 0) this.dragging = false;
  };

  private _onDrop = (e: DragEvent) => {
    if (!this.dragging) return;
    e.preventDefault();
    this._dragDepth = 0;
    this.dragging = false;
    this._addFiles(Array.from(e.dataTransfer?.files ?? []));
  };

  private _onSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const has = slot.assignedNodes({ flatten: true })
      .some(n => (n.nodeType === Node.TEXT_NODE ? !!n.textContent?.trim() : true));
    if (slot.name === 'hint') this._hasHint = has;
    if (slot.name === 'limit') this._hasLimit = has;
  }

  // ── Render ─────────────────────────────────────────────────────────────

  private _renderFile(entry: FileUploadEntry) {
    const labels = this._labels;
    const preview = this._preview(entry.file);
    const showOverlay = entry.status !== 'done';
    const status = entry.status === 'error'
      ? labels.error
      : entry.progress === null
        ? labels.queued
        : `${entry.progress} %`;

    return html`
      <li
        class=${classMap({ file: true, 'is-error': entry.status === 'error' })}
        title=${entry.file.name}
      >
        ${preview
          ? html`<img class="file-image" src=${preview} alt=${entry.file.name}>`
          : html`
            <div class="file-placeholder">
              <svg viewBox="0 0 32 32" aria-hidden="true">${iconDocument}</svg>
              <span class="file-name">${entry.file.name}</span>
            </div>`}
        ${showOverlay ? html`
          <div class="overlay">
            <div class="status" role="status">${status}</div>
            ${entry.status !== 'error' ? html`
              <div
                class="bar"
                role="progressbar"
                aria-label=${entry.file.name}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow=${entry.progress ?? 0}
              >
                <div class="bar-step" style=${styleMap({ width: `${entry.progress ?? 0}%` })}></div>
              </div>` : nothing}
          </div>` : nothing}
        ${this.disabled ? nothing : html`
          <button
            type="button"
            class="remove"
            aria-label=${`${labels.remove}: ${entry.file.name}`}
            @click=${() => this._removeEntry(entry.file, true)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">${iconRemove}</svg>
          </button>`}
      </li>
    `;
  }

  render() {
    const full = this._isFull && Number.isFinite(this._limit);
    const singleFull = full && this._limit === 1;
    const [before, after] = this.longLabel.includes('{action}')
      ? this.longLabel.split('{action}')
      : ['', ` ${this.longLabel}`];

    return html`
      <div class=${classMap({ root: true, 'single-full': singleFull })}>
        <label
          part="dropzone"
          class=${classMap({ dropzone: true, 'is-full': full && !singleFull })}
        >
          <svg class="frame" aria-hidden="true">
            <rect width="100%" height="100%" rx="8" ry="8"></rect>
          </svg>
          <input
            type="file"
            accept=${this.accept || nothing}
            ?multiple=${this.multiple}
            ?disabled=${this.disabled || full}
            ?required=${this.required && this._entries.length === 0}
            @change=${this._onInputChange}
          >
          <div class="content">
            <div class="title">
              <svg class="title-icon" viewBox="0 0 32 32" aria-hidden="true">${iconFrames}</svg>
              <div>
                <span class="short action">${this.label}</span>
                <span class="long">${before}<strong class="action">${this.label}</strong>${after}</span>
              </div>
            </div>
            <div class=${classMap({ hint: true, 'has-content': this._hasHint })}>
              <slot name="hint" @slotchange=${this._onSlotChange}></slot>
            </div>
          </div>
          <div class="drop" aria-hidden="true">${this.dropLabel}</div>
        </label>

        <div class=${classMap({ limit: true, 'is-shown': full && !singleFull && this._hasLimit })}>
          <slot name="limit" @slotchange=${this._onSlotChange}></slot>
        </div>

        <div class="errors" role="alert">${this._errors.map(e => html`<div class="error">${e.message}</div>`)}</div>

        <ul part="files" class=${classMap({ files: true, single: !this.multiple })}>${this._entries.map(e => this._renderFile(e))}</ul>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-file-upload': MinisFileUpload;
  }
}
