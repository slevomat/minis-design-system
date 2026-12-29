import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import '@minis/icons';
import type { IconName } from '@minis/icons';
import { MinisFormField } from '../field/form-field.js';
import '../button/button.js';
import { autocompleteStyles } from './autocomplete.styles.js';
import { autocompleteLabels, type AutocompleteLabels } from './labels.js';
import { LatestRequest } from './latest-request.js';
import { exactMatch, highlight, matches } from './match.js';

/** One suggestion */
export interface AutocompleteItem {
  /** ID; submitted with `require-choice` */
  value: string;
  /** Text of the row and, once chosen, of the field */
  label: string;
  /** Second line */
  description?: string;
  icon?: IconName;
  /** URL of a small round picture, such as a flag. Wins over `icon`. */
  image?: string;
}

/** Fetches suggestions. Pass `signal` to `fetch()` so outdated requests stop. */
export type AutocompleteLoad = (query: string, options: { signal: AbortSignal; limit: number }) => Promise<AutocompleteItem[]>;

export type AutocompleteVariant = 'input' | 'search';

/** Detail of the `choose` event */
export interface ChooseEventDetail {
  item: AutocompleteItem;
}

/**
 * Mini*S Autocomplete
 *
 * Text field that suggests as people type: an ARIA combobox with a listbox.
 * Focus stays in the field; the highlighted suggestion is exposed through
 * `aria-activedescendant`, so the field and the list share this shadow root.
 *
 * Suggestions come from `items` (filtered here, ignoring diacritics), from
 * `load` (delay, loading, late answers and failure are handled here), or both.
 *
 * By default any text is valid and the form gets that text. With
 * `require-choice` it gets the chosen item's `value`, and text that isn't one
 * of the choices is an error.
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>`
 * @csspart control - The native `<input>`
 * @csspart icon - The leading magnifier (`variant="search"`)
 * @csspart clear - The clear button
 * @csspart panel - The suggestions panel, as wide as the field
 * @csspart option - A suggestion
 * @csspart description - The help text
 * @csspart error-message - The inline error box
 * @fires input - The text changed: typing (native), choosing or clearing (composed)
 * @fires choose - A suggestion was chosen; `detail.item`
 * @fires change - On commit: a choice, Enter, or leaving the field after an edit
 * @fires clear - The clear button or Escape emptied the field
 *
 * @example
 * ```html
 * <minis-autocomplete label="Obec" name="city"></minis-autocomplete>
 * <script type="module">
 *   field.load = (query, { signal }) => fetch(`/cities?q=${encodeURIComponent(query)}`, { signal }).then(r => r.json());
 * </script>
 * ```
 */
@customElement('minis-autocomplete')
export class MinisAutocomplete extends MinisFormField {
  static styles = autocompleteStyles;

  /** `input` looks like `<minis-input>`; `search` like `<minis-search>`: magnifier, hidden label, full width */
  @property({ type: String, reflect: true })
  variant: AutocompleteVariant = 'input';

  /** Shows the label with `variant="search"` */
  @property({ type: Boolean, reflect: true, attribute: 'label-visible' })
  labelVisible = false;

  /** Suggestions known up front */
  @property({ attribute: false }) items: AutocompleteItem[] = [];

  /** Fetches suggestions for the typed text */
  @property({ attribute: false }) load?: AutocompleteLoad;

  /** Only a suggestion is a valid value; the form gets its `value` instead of the text */
  @property({ type: Boolean, reflect: true, attribute: 'require-choice' })
  requireChoice = false;

  /**
   * What the field shows. The same as `value`, except with `require-choice`:
   * there it names a preset `value` that isn't in `items`.
   */
  @property({ type: String }) text = '';

  /** Most suggestions shown at once */
  @property({ type: Number }) limit = 10;

  /** Characters needed before `load` is called */
  @property({ type: Number, attribute: 'min-chars' }) minChars = 1;

  /** Pause in typing before `load` is called, in ms */
  @property({ type: Number }) delay = 500;

  /** Shown when nothing fits. With `require-choice` there is a default; without it the panel just closes. */
  @property({ type: String, attribute: 'empty-text' }) emptyText?: string;

  /** `cs` (default) or `sk` */
  @property({ type: String }) locale = 'cs';

  /** Overrides single texts, see `AutocompleteLabels` */
  @property({ attribute: false }) labels: Partial<AutocompleteLabels> = {};

  @property({ type: String }) autocomplete = 'off';
  @property({ type: String }) inputmode?: string;

  @query('input') private _input!: HTMLInputElement | null;
  @query('.panel') private _panel!: HTMLElement | null;

  @state() private _open = false;
  @state() private _options: AutocompleteItem[] = [];
  @state() private _active = -1;
  @state() private _phase: 'ready' | 'loading' | 'failed' = 'ready';
  /** `require-choice`: the text was left without naming a choice */
  @state() private _unmatched = false;
  @state() private _announcement = '';

  private _selected: AutocompleteItem | null = null;
  /** Typed since the last choice, so the text is a query and not just the chosen label */
  private _edited = false;
  /** What `load` returned and the query it belongs to */
  private _loaded: { query: string; items: AutocompleteItem[] } | null = null;
  private _request = new LatestRequest<AutocompleteItem[]>();

  /** `value` as this component last set it; anything else came from outside */
  private _ownValue = '';
  private _defaultText = '';
  /** Text and value at the last `change` */
  private _committed = '';
  private _hasFocus = false;

  protected get control() {
    return this._input;
  }

  /** The chosen suggestion, or null once the text was edited */
  get selectedItem(): AutocompleteItem | null {
    return this._selected;
  }

  protected get texts(): AutocompleteLabels {
    return autocompleteLabels(this.locale, this.labels);
  }

  protected get shownError(): string {
    return this.error || (this._unmatched ? this.texts.notChosen : '');
  }

  /** Selects the text (like `HTMLInputElement.select()`) */
  select() {
    this._input?.select();
  }

  // ---- Lifecycle -----------------------------------------------------------

  connectedCallback() {
    super.connectedCallback();
    this._defaultText = this.getAttribute('text') ?? this.text;
    this.addEventListener('focusin', this._onFocusIn);
    this.addEventListener('focusout', this._onFocusOut);
    document.addEventListener('pointerdown', this._onDocumentPointerDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('focusin', this._onFocusIn);
    this.removeEventListener('focusout', this._onFocusOut);
    document.removeEventListener('pointerdown', this._onDocumentPointerDown);
    this._request.cancel();
    this._close();
  }

  formResetCallback() {
    super.formResetCallback();
    this._request.cancel();
    this._close();
    this.text = this._defaultText;
    this._adoptValue();
  }

  formStateRestoreCallback(state: string | File | FormData | null) {
    if (!(state instanceof FormData)) return;
    this.value = String(state.get('value') ?? '');
    this.text = String(state.get('text') ?? '');
    this._adoptValue();
  }

  protected willUpdate(changed: PropertyValues) {
    super.willUpdate(changed);
    if (changed.has('value') && this.value !== this._ownValue) this._adoptValue();
    else if (changed.has('items') && this.requireChoice && this.value && !this._selected) this._adoptValue();
    else if (changed.has('text') && !this.requireChoice && this.text !== this.value) this.value = this._ownValue = this.text;
    if (changed.has('items') && this._open) this._refresh();
    if (this._open && (this.disabled || this.readonly)) this._close();
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (changed.has('text') && !changed.has('value')) this.syncFormValue();
    this.toggleAttribute('has-text', !!this.text);
    if (this._panelShown) this._place();
    if (changed.has('_active') && this._active >= 0) {
      this.renderRoot.querySelector('.option[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    }
  }

  protected syncFormValue() {
    const state = new FormData();
    state.set('value', this.value);
    state.set('text', this.text);
    this.internals.setFormValue(this.value, state);
  }

  protected syncValidity() {
    const unresolved = this.requireChoice && !!this.text.trim() && !this.value;
    this._input?.setCustomValidity(unresolved ? this.texts.notChosen : '');
    super.syncValidity();
  }

  /** Takes over a `value` set from outside: finds its item and text. */
  private _adoptValue() {
    this._ownValue = this.value;
    this._edited = false;
    this._unmatched = false;
    if (!this.requireChoice) {
      this._selected = null;
      this.text = this.value;
      return;
    }
    this._selected = [...this.items, ...this._loaded?.items ?? []].find(item => item.value === this.value) ?? null;
    if (this._selected) this.text = this._selected.label;
    else if (!this.value) this.text = '';
  }

  // ---- Value ---------------------------------------------------------------

  private _setText(text: string, item: AutocompleteItem | null) {
    this.text = text;
    this._selected = item;
    this.value = this._ownValue = this.requireChoice ? item?.value ?? '' : text;
  }

  private _fire(type: 'input' | 'clear') {
    this.dispatchEvent(new Event(type, { bubbles: true, composed: true }));
  }

  private _choose(item: AutocompleteItem) {
    this._request.cancel();
    this._setText(item.label, item);
    this._edited = false;
    this._unmatched = false;
    this._close();
    this._fire('input');
    this.dispatchEvent(new CustomEvent<ChooseEventDetail>('choose', { bubbles: true, composed: true, detail: { item } }));
    this._commit();
  }

  /** Empties the field, keeps focus in it, fires `input` and `clear`. */
  clear() {
    if (!this.text) return;
    this._request.cancel();
    this._setText('', null);
    this._edited = false;
    this._unmatched = false;
    this._close();
    this._input?.focus();
    this._fire('input');
    this._fire('clear');
  }

  /** `require-choice`: a fully typed label counts as choosing it. */
  private _resolve() {
    if (!this.requireChoice || this.value || !this.text.trim()) return;
    const item = exactMatch([...this.items, ...this._loaded?.items ?? []], this.text);
    if (item) {
      this._setText(item.label, item);
      this._edited = false;
      this.dispatchEvent(new CustomEvent<ChooseEventDetail>('choose', { bubbles: true, composed: true, detail: { item } }));
    } else {
      this._unmatched = true;
    }
  }

  /** `require-choice`: the answer on its way may still turn the text into a choice. */
  private get _awaitsChoice(): boolean {
    return this.requireChoice && !this.value && this._request.pending && !exactMatch(this.items, this.text);
  }

  /** Fires `change` when something changed since the last one. */
  private _commit() {
    if (this._awaitsChoice) return;
    this._resolve();
    const now = this._snapshot();
    if (now === this._committed) return;
    this._committed = now;
    this._touched = true;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private _snapshot() {
    return JSON.stringify([this.value, this.text]);
  }

  // ---- Suggestions ---------------------------------------------------------

  private get _panelShown(): boolean {
    return this._open && (this._options.length > 0 || this._phase !== 'ready' || !!this._emptyNote);
  }

  private get _emptyNote(): string {
    if (!this.text.trim() || (this.load && this.text.trim().length < this.minChars)) return '';
    return this.emptyText ?? (this.requireChoice ? this.texts.empty : '');
  }

  /** Shows the suggestions for the current text. */
  showSuggestions() {
    this._show(true);
  }

  private _show(mayLoad: boolean) {
    if (this.disabled || this.readonly || this._open) return;
    this._open = true;
    this._active = -1;
    this._refresh(0, mayLoad);
  }

  private _close() {
    this._open = false;
    this._active = -1;
    this._announcement = '';
  }

  /** Local matches right away; `load` fills up the rest. */
  private _refresh(delay = 0, mayLoad = true) {
    const query = this.text.trim();
    // Reopened after a choice: offer the whole list again, not just the chosen item.
    const filter = this._edited || !this._selected ? query : '';
    const local = this.items.filter(item => matches(item.label, filter)).slice(0, this.limit);
    const known = this._loaded?.query === query ? this._loaded.items : null;
    this._showOptions(local, known ?? []);
    this._request.cancel();
    this._phase = 'ready';

    if (this.load && mayLoad && !known && query.length >= Math.max(this.minChars, 1) && local.length < this.limit) {
      const load = this.load;
      this._phase = 'loading';
      this._announcement = this.texts.loading;
      this._request.run(
        delay,
        signal => load(query, { signal, limit: this.limit }),
        items => {
          this._loaded = { query, items };
          this._phase = 'ready';
          this._showOptions(local, items);
          this._announce();
          if (!this._hasFocus) this._commit(); // the field was left before the answer came
        },
        () => {
          this._phase = 'failed';
          if (this._open) this._announcement = this.texts.failed;
          if (!this._hasFocus) this._commit();
        },
      );
    } else {
      this._announce();
    }
  }

  private _showOptions(local: AutocompleteItem[], loaded: AutocompleteItem[]) {
    const active = this._options[this._active]?.value;
    const ids = new Set(local.map(item => item.value));
    this._options = [...local, ...loaded.filter(item => !ids.has(item.value))].slice(0, this.limit);
    // An answer that arrives while someone is on a local match must not move them.
    this._active = active === undefined ? -1 : this._options.findIndex(item => item.value === active);
  }

  private _announce() {
    if (!this._open) return;
    const count = this._options.length;
    this._announcement = count ? this.texts.count(count) : this._emptyNote;
  }

  private _retry() {
    this._input?.focus();
    this._refresh();
  }

  /** Flips above the field when there is more room there. */
  private _place() {
    const panel = this._panel;
    const field = panel?.parentElement?.getBoundingClientRect();
    if (!panel || !field) return;
    const visible = window.visualViewport; // what the on-screen keyboard leaves
    const top = visible?.offsetTop ?? 0;
    const below = top + (visible?.height ?? window.innerHeight) - field.bottom;
    panel.toggleAttribute('data-above', below < panel.offsetHeight && field.top - top > below);
  }

  // ---- Events --------------------------------------------------------------

  private _onInput(e: Event) {
    this._setText((e.target as HTMLInputElement).value, null);
    this._edited = true;
    this._unmatched = false;
    this._open = true;
    this._active = -1;
    this._refresh(this.delay);
  }

  private _move(step: 1 | -1) {
    const last = this._options.length - 1;
    if (last < 0) return;
    if (this._active < 0) this._active = step > 0 ? 0 : last;
    else this._active = this._active + step > last ? 0 : this._active + step < 0 ? last : this._active + step;
  }

  private _onKeydown(e: KeyboardEvent) {
    if (e.isComposing || this.disabled || this.readonly) return;
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        this.showSuggestions();
        if (!e.altKey) this._move(e.key === 'ArrowDown' ? 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (this._panelShown && this._active >= 0) {
          this._choose(this._options[this._active]);
        } else if (!this._awaitsChoice) {
          this._request.cancel();
          this._close();
          this._commit();
          // A shadow-root input can't do implicit submission itself. Wait for the validity to follow the value.
          void this.updateComplete.then(() => this.form?.requestSubmit());
        }
        break;
      case 'Escape':
        if (this._panelShown) {
          this._request.cancel();
          this._close();
        } else if (this.text) {
          this.clear();
        } else {
          return;
        }
        e.preventDefault();
        e.stopPropagation(); // a dialog around the field stays open
        break;
      case 'Tab':
        // The retry button is the next stop after a failure; otherwise leaving closes the panel.
        if (this._phase !== 'failed') this._close();
        break;
      case 'Home':
      case 'End':
      case 'ArrowLeft':
      case 'ArrowRight':
        this._active = -1; // back to the text; the browser moves the caret
        break;
    }
  }

  private _onOptionMove(e: PointerEvent, index: number) {
    if (e.pointerType === 'mouse' && this._active !== index) this._active = index;
  }

  // Both fire on the host only when focus crosses its edge.
  private _onFocusIn = () => {
    this._hasFocus = true;
    this._loaded = null; // the answer may depend on another field that changed meanwhile
    this._committed = this._snapshot();
  };

  private _onFocusOut = () => {
    this._hasFocus = false;
    if (!this._awaitsChoice) this._request.cancel();
    this._close();
    this._commit();
  };

  private _onDocumentPointerDown = (e: PointerEvent) => {
    if (this._open && !e.composedPath().includes(this)) this._close();
  };

  // ---- Rendering -----------------------------------------------------------

  private _optionId(index: number) {
    return `${this.fieldId}-option-${index}`;
  }

  private _renderOption(item: AutocompleteItem, index: number): TemplateResult {
    const query = this._edited ? this.text : '';
    return html`
      <div
        class="option"
        part="option"
        role="option"
        id=${this._optionId(index)}
        aria-selected=${index === this._active ? 'true' : 'false'}
        @pointermove=${(e: PointerEvent) => this._onOptionMove(e, index)}
        @click=${() => this._choose(item)}
      >
        ${item.image
          ? html`<img class="image" src=${item.image} alt="" />`
          : item.icon ? html`<minis-icon name=${item.icon} size="16"></minis-icon>` : nothing}
        <span class="text">${highlight(item.label, query).map(part => (part.match
          ? html`<span class="match">${part.text}</span>`
          : part.text))}${item.description
          ? html` <span class="option-description">${item.description}</span>`
          : nothing}</span>
      </div>
    `;
  }

  private _renderNote(): TemplateResult | typeof nothing {
    if (this._phase === 'loading') {
      return html`<div class="note" aria-hidden="true"><span class="loader"><span></span><span></span><span></span></span></div>`;
    }
    if (this._phase === 'failed') {
      return html`
        <div class="note">
          <span class="failed">${this.texts.failed}</span>
          <minis-button variant="tertiary" size="sm" @click=${this._retry}>${this.texts.retry}</minis-button>
        </div>
      `;
    }
    return this._options.length ? nothing : html`<div class="note">${this._emptyNote}</div>`;
  }

  render() {
    const { texts } = this;
    const shown = this._panelShown;
    const hasList = shown && this._options.length > 0;
    const listId = `${this.fieldId}-list`;
    const canClear = !!this.text && !this.disabled && !this.readonly && !this.loading;
    return this.renderField(html`
      <input
        id=${this.controlId}
        class="control"
        part="control"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded=${hasList ? 'true' : 'false'}
        aria-controls=${listId}
        aria-activedescendant=${hasList && this._active >= 0 ? this._optionId(this._active) : nothing}
        .value=${live(this.text)}
        placeholder=${ifDefined(this.placeholder)}
        autocomplete=${this.autocomplete as HTMLInputElement['autocomplete']}
        inputmode=${ifDefined(this.inputmode)}
        maxlength=${ifDefined(this.maxlength)}
        spellcheck="false"
        ?required=${this.required}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        aria-label=${ifDefined(this.accessibleLabel)}
        aria-describedby=${this.describedBy || nothing}
        aria-busy=${this.loading ? 'true' : nothing}
        @click=${() => this._show(this._edited) /* no request just for clicking into a filled field */}
        @input=${this._onInput}
        @keydown=${this._onKeydown}
      />
      ${this.variant === 'search' ? html`
        <minis-icon class="icon" part="icon" name="search" size="16" aria-hidden="true"></minis-icon>
      ` : nothing}
      <button
        class="clear"
        part="clear"
        type="button"
        aria-label=${texts.clear}
        ?hidden=${!canClear}
        @click=${() => this.clear()}
      >
        <minis-icon name="close" size="16" aria-hidden="true"></minis-icon>
      </button>
      <div class="panel" part="panel" ?hidden=${!shown} @mousedown=${(e: Event) => e.preventDefault()}>
        <div class="scroller">
          <div role="listbox" id=${listId} aria-label=${texts.list} ?hidden=${!hasList}>
            ${hasList ? this._options.map((item, index) => this._renderOption(item, index)) : nothing}
          </div>
          ${shown ? this._renderNote() : nothing}
        </div>
      </div>
      <span class="status" role="status">${this._announcement}</span>
    `);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-autocomplete': MinisAutocomplete;
  }
  interface HTMLElementEventMap {
    choose: CustomEvent<ChooseEventDetail>;
  }
}
