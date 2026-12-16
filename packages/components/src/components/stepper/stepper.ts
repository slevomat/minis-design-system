import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { MinisFormField } from '../field/form-field.js';
import { stepperStyles } from './stepper.styles.js';

export type StepperLayout = 'stacked' | 'one-line';
export type StepperInputWidth = 'narrow' | 'default' | 'wide';

/** How long the max-reached hint stays visible (production tooltip: 2 s). */
const HINT_TIMEOUT = 2000;

/**
 * Mini*S Stepper
 *
 * Production's "dynamic counter" (slevomat `_dynamic-counter.styl`,
 * `Product/_dynamicCounter.latte`, `js/input/dynamic-counter.ts`): a number
 * field between a − and a + button, for counts — persons, rooms, pieces in
 * the cart.
 *
 * - The value is always a number between `min` and `max`: typing is
 *   committed (and clamped) on `change` — blur or Enter; Escape reverts;
 *   anything that isn't a number reverts to the last value (production).
 * - At a limit the matching button turns grey (`aria-disabled`) but stays
 *   clickable, so a click on + at `max` can show `max-hint` (production's
 *   2-second tooltip, shown here in the description area).
 * - Arrow Up / Down step, Home / End jump to `min` / `max`.
 * - `unit` / `formatValue` show a count text ("2 ks") while the field isn't
 *   focused; focusing it shows the bare number for editing (production overlay).
 *
 * Carries the shared field anatomy from `MinisFormField` (label, description,
 * error, form association, validity).
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>`
 * @csspart control - The native `<input type="number">`
 * @csspart decrement - The − button
 * @csspart increment - The + button
 * @csspart display - The count text shown over the field (`unit` / `formatValue`)
 * @csspart hint - The max-reached hint
 * @fires input - On every keystroke and on every ± step
 * @fires change - When a new value is committed (± step, blur / Enter after typing)
 *
 * @example
 * ```html
 * <minis-stepper label="Počet kusů" name="count" value="1" min="1" max="10"
 *   max-hint="Víc kusů nelze objednat"></minis-stepper>
 * <minis-stepper layout="one-line" label="Dospělí" value="2" min="1" max="6"></minis-stepper>
 * ```
 */
@customElement('minis-stepper')
export class MinisStepper extends MinisFormField {
  static styles = stepperStyles;

  /** Lowest value. Unset = no lower limit. */
  @property({ type: Number })
  min?: number;

  /** Highest value. Unset = no upper limit. */
  @property({ type: Number })
  max?: number;

  /** How much one ± click or arrow key changes the value. */
  @property({ type: Number })
  step = 1;

  /** `stacked` (label above) or `one-line` (label beside, production `--one-line`). */
  @property({ type: String, reflect: true })
  layout: StepperLayout = 'stacked';

  /** Width of the number field: `narrow` 44 px, `default` 80 px, `wide` 142 px. `one-line` is always 48 px. */
  @property({ type: String, reflect: true, attribute: 'input-width' })
  inputWidth: StepperInputWidth = 'default';

  /** Shown for 2 s when + is pressed at `max` (production's max-count tooltip). */
  @property({ type: String, attribute: 'max-hint' })
  maxHint = '';

  /**
   * Unit shown after the number while the field isn't focused — `"ks"` →
   * "2 ks" (production `countText`). For anything richer use `formatValue`.
   */
  @property({ type: String })
  unit = '';

  /**
   * Formats the number shown while the field isn't focused (production
   * `getCountTextCallback`, e.g. "3 noci"). Wins over `unit`. Also used as
   * the field's `aria-valuetext`.
   */
  @property({ attribute: false })
  formatValue?: (value: number) => string;

  /** Accessible name of the − button. */
  @property({ type: String, attribute: 'decrement-label' })
  decrementLabel = 'Decrease';

  /** Accessible name of the + button. */
  @property({ type: String, attribute: 'increment-label' })
  incrementLabel = 'Increase';

  @state()
  private _hintVisible = false;

  @state()
  private _focused = false;

  @query('input')
  private _input!: HTMLInputElement | null;

  /** True while the user is typing — the raw text isn't clamped until committed. */
  private _editing = false;

  /** Last committed value — Escape and non-numbers revert to it. */
  private _committed = '';

  private _hintTimer?: number;

  protected get control() {
    return this._input;
  }

  /** The value as a number. */
  get valueAsNumber(): number {
    return this._parse(this.value);
  }

  /** Adds `step` (like `HTMLInputElement.stepUp()`); fires `input` + `change`. */
  stepUp() {
    this._stepBy(1);
  }

  /** Subtracts `step`; fires `input` + `change`. */
  stepDown() {
    this._stepBy(-1);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearTimeout(this._hintTimer);
  }

  // ---- Value normalisation -------------------------------------------------

  protected willUpdate(changed: PropertyValues) {
    super.willUpdate(changed);
    if (!this._editing && (changed.has('value') || changed.has('min') || changed.has('max'))) {
      const normalised = this._normalise(this.value);
      if (normalised !== this.value) this.value = normalised;
      this._committed = this.value;
    }
    this.toggleAttribute('at-min', !this._canDecrease);
    this.toggleAttribute('at-max', !this._canIncrease);
    if (this._canIncrease && this._hintVisible) this._hideHint();
  }

  private _parse(raw: string): number {
    const n = parseFloat(raw);
    return Number.isNaN(n) ? (this.min ?? 0) : n;
  }

  private _clamp(n: number): number {
    if (this.min != null && n < this.min) return this.min;
    if (this.max != null && n > this.max) return this.max;
    return n;
  }

  /** Production input-type-number.ts: `String(parseFloat(value))`, then clamped. */
  private _normalise(raw: string): string {
    return String(this._clamp(this._parse(raw)));
  }

  private get _canDecrease(): boolean {
    return this.min == null || this.valueAsNumber > this.min;
  }

  private get _canIncrease(): boolean {
    return this.max == null || this.valueAsNumber < this.max;
  }

  private get _inert(): boolean {
    return this.disabled || this.readonly;
  }

  // ---- Stepping ------------------------------------------------------------

  private _stepBy(direction: 1 | -1) {
    if (this._inert) return;
    if (direction > 0 && !this._canIncrease) {
      this._showHint();
      return;
    }
    if (direction < 0 && !this._canDecrease) return;
    // Round away float noise (0.1 + 0.2) without limiting real decimals.
    const next = this._clamp(Math.round((this.valueAsNumber + direction * this.step) * 1e6) / 1e6);
    this._setCommitted(String(next));
    if (direction > 0 && this.max != null && next >= this.max) this._showHint();
  }

  private _setCommitted(value: string) {
    this._editing = false;
    if (value === this._committed) {
      this.value = value;
      return;
    }
    this.value = value;
    this._committed = value;
    this._touched = true;
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private _showHint() {
    if (!this.maxHint) return;
    window.clearTimeout(this._hintTimer);
    this._hintVisible = true;
    this._hintTimer = window.setTimeout(() => this._hideHint(), HINT_TIMEOUT);
  }

  private _hideHint() {
    window.clearTimeout(this._hintTimer);
    this._hintVisible = false;
  }

  // ---- Event handlers ------------------------------------------------------

  private _onInput(e: Event) {
    this._editing = true;
    this.handleInput(e);
  }

  /** Commit typed text: numbers are clamped, anything else reverts (production). */
  private _onChange() {
    const raw = this._input?.value ?? '';
    const n = parseFloat(raw);
    this._setCommitted(Number.isNaN(n) ? this._committed : String(this._clamp(n)));
    if (this._input) this._input.value = this.value;
  }

  private _onKeydown(e: KeyboardEvent) {
    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        this._stepBy(1);
        break;
      case 'ArrowDown':
        e.preventDefault();
        this._stepBy(-1);
        break;
      case 'Home':
        if (this.min != null && !this._inert) {
          e.preventDefault();
          this._setCommitted(String(this.min));
        }
        break;
      case 'End':
        if (this.max != null && !this._inert) {
          e.preventDefault();
          this._setCommitted(String(this.max));
        }
        break;
      case 'Escape':
        if (this._editing) {
          e.preventDefault();
          this._editing = false;
          this.value = this._committed;
          if (this._input) this._input.value = this._committed;
        }
        break;
    }
  }

  /** Leaving the field without a change (same text typed) ends editing too. */
  private _onBlur() {
    this._editing = false;
    this._focused = false;
  }

  private _onFocus() {
    this._focused = true;
  }

  /** The formatted count text, or '' when the field shows the bare number. */
  private get _valueText(): string {
    if (this.formatValue) return this.formatValue(this.valueAsNumber);
    if (this.unit) return `${this.valueAsNumber} ${this.unit}`;
    return '';
  }

  /** Production blurs number fields on wheel so scrolling the page never changes a count. */
  private _onWheel() {
    if (this.shadowRoot?.activeElement === this._input) this._input?.blur();
  }

  /** Keep focus where it is — a ± click shouldn't steal it (production blurs the button). */
  private _keepFocus(e: Event) {
    e.preventDefault();
  }

  render() {
    const hintId = `${this.fieldId}-hint`;
    const describedBy = [this.describedBy, this._hintVisible ? hintId : ''].filter(Boolean).join(' ');
    const valueText = this._valueText;
    return html`
      ${this.renderField(html`
        <button
          type="button"
          class="button decrement"
          part="decrement"
          tabindex="-1"
          aria-label=${this.decrementLabel}
          aria-controls=${this.controlId}
          aria-disabled=${this._canDecrease && !this._inert ? 'false' : 'true'}
          ?disabled=${this.disabled}
          @mousedown=${this._keepFocus}
          @click=${() => this._stepBy(-1)}
        ><span class="glyph" aria-hidden="true">&ndash;</span></button>
        <span class="field-box">
        <input
          id=${this.controlId}
          class="control"
          part="control"
          type="number"
          inputmode="numeric"
          name=${ifDefined(this.name)}
          .value=${live(this.value)}
          min=${ifDefined(this.min)}
          max=${ifDefined(this.max)}
          step=${this.step}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          aria-label=${ifDefined(this.accessibleLabel)}
          aria-describedby=${describedBy || nothing}
          aria-valuetext=${valueText || nothing}
          @input=${this._onInput}
          @change=${this._onChange}
          @keydown=${this._onKeydown}
          @focus=${this._onFocus}
          @blur=${this._onBlur}
          @wheel=${this._onWheel}
        />${valueText && !this._focused
          ? html`<span class="display" part="display" aria-hidden="true">${valueText}</span>`
          : nothing}</span>
        <button
          type="button"
          class="button increment"
          part="increment"
          tabindex="-1"
          aria-label=${this.incrementLabel}
          aria-controls=${this.controlId}
          aria-disabled=${this._canIncrease && !this._inert ? 'false' : 'true'}
          ?disabled=${this.disabled}
          @mousedown=${this._keepFocus}
          @click=${() => this._stepBy(1)}
        ><span class="glyph" aria-hidden="true">+</span></button>
      `)}
      <span class="hint ${this._hintVisible ? 'visible' : ''}" part="hint" id=${hintId} role="status"
        >${this._hintVisible ? this.maxHint : nothing}</span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-stepper': MinisStepper;
  }
}
