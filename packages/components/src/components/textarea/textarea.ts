import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { MinisFormField } from '../field/form-field.js';
import { textareaStyles } from './textarea.styles.js';

/**
 * Mini*S Textarea
 *
 * Multi-line text field with the production skin (slevomat `_base.styl`
 * `textarea`) on Mini*S tokens: same states as `<minis-input>`, min-height
 * 40 px (32 px from 1008 px), padding 8 px, `resize: vertical`.
 *
 * Production behaviour, built in:
 * - `autoresize` — grows with its content between the `rows` height and
 *   `--textarea-max-height` (production `.js-autoresize-textarea`).
 * - character counter — shown right-aligned in the description row whenever
 *   `maxlength` is set (production `max-length-indicator.ts`); hide it with
 *   `no-counter`.
 *
 * Label, description, inline error, form association, validity, `size` and
 * `loading` come from `MinisFormField`.
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>`
 * @csspart control - The native `<textarea>`
 * @csspart description - The help text
 * @csspart counter - The character counter
 * @csspart error-message - The inline error box
 * @fires input - Native, on every keystroke (composed)
 * @fires change - On commit (blur after editing)
 *
 * @example
 * ```html
 * <minis-textarea label="Vaše hodnocení" rows="4" autoresize maxlength="500"></minis-textarea>
 * ```
 */
@customElement('minis-textarea')
export class MinisTextarea extends MinisFormField {
  static styles = textareaStyles;

  /** Visible rows — the starting (and, with `autoresize`, the smallest) height */
  @property({ type: Number })
  rows = 2;

  /** Grows the field to fit its content, up to `--textarea-max-height` (then it scrolls) */
  @property({ type: Boolean, reflect: true })
  autoresize = false;

  /** Hard character limit. Shows the `n/max` counter unless `no-counter` is set. */
  @property({ type: Number })
  maxlength?: number;

  @property({ type: Number })
  minlength?: number;

  /** Hides the character counter that `maxlength` turns on */
  @property({ type: Boolean, attribute: 'no-counter', reflect: true })
  noCounter = false;

  @property({ type: String }) autocomplete?: string;

  @property({ type: String }) wrap?: 'soft' | 'hard' | 'off';

  @query('textarea')
  private _textarea!: HTMLTextAreaElement | null;

  private _resizeObserver?: ResizeObserver;
  private _lastWidth = 0;

  protected get control() {
    return this._textarea;
  }

  /** Selects the text (like `HTMLTextAreaElement.select()`) */
  select() {
    this._textarea?.select();
  }

  private get _showCounter() {
    return this.maxlength !== undefined && this.maxlength >= 0 && !this.noCounter;
  }

  /** Counter id joins the native `aria-describedby`, so screen readers read "120/500" with the field */
  protected get describedBy(): string {
    const ids = super.describedBy;
    return this._showCounter ? [ids, `${this.fieldId}-counter`].filter(Boolean).join(' ') : ids;
  }

  connectedCallback() {
    super.connectedCallback();
    // Width changes re-wrap the text, so the auto height must follow.
    this._resizeObserver = new ResizeObserver(entries => {
      const width = entries[0]?.contentRect.width ?? 0;
      if (width !== this._lastWidth) {
        this._lastWidth = width;
        this._resize();
      }
    });
    this._resizeObserver.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._resizeObserver?.disconnect();
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (changed.has('value') || changed.has('autoresize') || changed.has('rows') || changed.has('size')) {
      this._resize();
    }
  }

  /**
   * Production autoresize-textarea.ts, but it also shrinks: measure at the
   * `rows` height, then grow to scrollHeight, capped by max-height (then scroll).
   */
  private _resize() {
    const ta = this._textarea;
    if (!ta) return;
    if (!this.autoresize) {
      ta.style.removeProperty('height');
      ta.style.removeProperty('overflow-y');
      return;
    }
    ta.style.height = 'auto';
    const cs = getComputedStyle(ta);
    const borders = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
    const max = parseFloat(cs.maxHeight);
    const wanted = ta.scrollHeight + borders;
    const capped = Number.isNaN(max) ? wanted : Math.min(wanted, max);
    ta.style.height = `${capped}px`;
    ta.style.overflowY = wanted > capped ? 'auto' : 'hidden';
  }

  private _renderCounter() {
    if (!this._showCounter) return nothing;
    const length = this.value.length;
    const over = length > (this.maxlength ?? 0);
    return html`
      <span class="counter" part="counter" id="${this.fieldId}-counter" ?data-over=${over}>
        ${length}/${this.maxlength}
      </span>
    `;
  }

  render() {
    return html`
      ${this.renderField(html`
        <textarea
          id=${this.controlId}
          class="control"
          part="control"
          name=${ifDefined(this.name)}
          .value=${live(this.value)}
          rows=${this.rows}
          placeholder=${ifDefined(this.placeholder)}
          autocomplete=${ifDefined(this.autocomplete as HTMLTextAreaElement['autocomplete'] | undefined)}
          wrap=${ifDefined(this.wrap)}
          minlength=${ifDefined(this.minlength)}
          maxlength=${ifDefined(this.maxlength)}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          aria-label=${ifDefined(this.accessibleLabel)}
          aria-describedby=${this.describedBy || nothing}
          aria-busy=${this.loading ? 'true' : nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
        ></textarea>
      `)}
      ${this._renderCounter()}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-textarea': MinisTextarea;
  }
}
