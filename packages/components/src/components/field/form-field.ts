import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';

/** Field sizes — match the Figma `Size` variant names. */
export type FieldSize = 'md' | 'lg';

type NativeControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

let fieldCounter = 0;

/**
 * Base class for every text-like Mini*S form control (`<minis-input>` now;
 * textarea, select, stepper, password, phone… later).
 *
 * It owns the field anatomy — label, description (help text), inline error
 * message — and the form plumbing, so a subclass only renders its native
 * control with `class="control"` through `renderField()` and returns it from
 * `control`.
 *
 * Why one base class and not a `<minis-field>` wrapper: the label, the help
 * text and the error message must sit in the *same* shadow root as the native
 * control, or `<label for>` and `aria-describedby` can't reach it (ID
 * references don't cross shadow boundaries). Attributes + slots on each
 * control keep the markup one element deep and accessible.
 *
 * Form behaviour (ElementInternals, like `<minis-checkbox>`):
 * - submits `value` under `name`; `form.reset()` restores the initial value
 * - `<fieldset disabled>` disables it
 * - mirrors the native control's validity (`required`, `type`, `pattern`,
 *   `min`/`max`, `minlength`/`maxlength`…) and `error` as a custom error
 * - shows the invalid skin like `:user-invalid`: after the user changed the
 *   value, or after a submit attempt — never on first render — and always
 *   while `error` is set.
 *
 * Character counter (production `max-length-indicator.ts`): with `maxlength`
 * set, an `n/max` counter sits right-aligned on the description row. Each
 * subclass decides whether it shows by default (`counterByDefault`);
 * `counter` turns it on, `no-counter` off. A subclass must pass `maxlength`
 * to its native control itself.
 *
 * @slot label - Rich label content (instead of the `label` attribute)
 * @slot description - Rich help text (instead of the `description` attribute)
 * @slot error - Rich error message (instead of the `error` attribute)
 */
export abstract class MinisFormField extends LitElement {
  static formAssociated = true;
  static shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  /** Visible label above the control (production `typo-caption-sm typo-bold`) */
  @property({ type: String })
  label = '';

  /** Help text under the control */
  @property({ type: String })
  description = '';

  /**
   * Error message. While set, the field shows the invalid skin and the inline
   * error box, and reports a custom validity error to the form.
   */
  @property({ type: String, reflect: true })
  error?: string;

  /** Form field name */
  @property({ type: String, reflect: true })
  name?: string;

  /** Current value */
  @property({ type: String })
  value = '';

  @property({ type: String })
  placeholder?: string;

  @property({ type: Boolean, reflect: true })
  required = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  readonly = false;

  /** Hard character limit; also drives the `n/max` counter */
  @property({ type: Number })
  maxlength?: number;

  /** Shows the counter for `maxlength` where the control hides it by default (`<minis-input>`) */
  @property({ type: Boolean, reflect: true })
  counter = false;

  /** Hides the counter where the control shows it by default (`<minis-textarea>`) */
  @property({ type: Boolean, attribute: 'no-counter', reflect: true })
  noCounter = false;

  /** Shows the production three-dot loader inside the field (`.s-loading`) */
  @property({ type: Boolean, reflect: true })
  loading = false;

  /** `md` (default): 40 / 16 px, 32 / 14 px from 1008 px. `lg`: always 40 / 16 px (production `.input--big`). */
  @property({ type: String, reflect: true })
  size: FieldSize = 'md';

  /**
   * `aria-label` on the host is forwarded to the native control — for fields
   * without a visible label (a search box with an icon, a table cell).
   */
  @property({ type: String, attribute: 'aria-label' })
  accessibleLabel?: string;

  /** True once the user changed the value or a submit was attempted */
  @state()
  protected _touched = false;

  @state()
  private _slotted = { label: false, description: false, error: false };

  protected readonly internals: ElementInternals = this.attachInternals();

  /** ID prefix for the shadow-root label / description / error links */
  protected readonly fieldId = `minis-field-${++fieldCounter}`;

  private _defaultValue = '';

  /** The native control rendered by the subclass (`class="control"`) */
  protected abstract get control(): NativeControl | null;

  /** Whether `maxlength` shows the counter without the `counter` attribute */
  protected get counterByDefault(): boolean {
    return false;
  }

  /** Text of the inline error box. A control may add its own message; only `error` reports a custom error to the form. */
  protected get shownError(): string {
    return this.error ?? '';
  }

  /** True when the `n/max` counter is rendered */
  protected get showCounter(): boolean {
    return this.maxlength !== undefined && this.maxlength >= 0 && !this.noCounter
      && (this.counter || this.counterByDefault);
  }

  connectedCallback() {
    super.connectedCallback();
    this._defaultValue = this.getAttribute('value') ?? this.value;
    this.addEventListener('invalid', this._onInvalid);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('invalid', this._onInvalid);
  }

  // ---- Public form API (mirrors native controls) ---------------------------

  get form(): HTMLFormElement | null { return this.internals.form; }
  get validity(): ValidityState { return this.internals.validity; }
  get validationMessage(): string { return this.internals.validationMessage; }
  get willValidate(): boolean { return this.internals.willValidate; }
  checkValidity(): boolean { return this.internals.checkValidity(); }
  reportValidity(): boolean { return this.internals.reportValidity(); }

  /** Called by the browser on `form.reset()` */
  formResetCallback() {
    this.value = this._defaultValue;
    this._touched = false;
  }

  /** Called by the browser when an ancestor `<fieldset>` is (un)disabled */
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  /** Called by the browser on back/forward navigation or autofill */
  formStateRestoreCallback(state: string | File | FormData | null) {
    if (typeof state === 'string') this.value = state;
  }

  // ---- Lifecycle -----------------------------------------------------------

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (changed.has('value')) this.syncFormValue();
    this.syncValidity();
  }

  /** Hands the value to the form. Override to submit something other than `value` under `name`. */
  protected syncFormValue() {
    this.internals.setFormValue(this.value);
  }

  /** Copies the native control's validity (+ `error`) into ElementInternals. */
  protected syncValidity() {
    const control = this.control;
    if (!control) return;
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, control);
    } else if (!control.validity.valid) {
      this.internals.setValidity(control.validity, control.validationMessage, control);
    } else {
      this.internals.setValidity({});
    }
    const hasError = !!this.shownError || this._hasSlotted('error');
    const invalid = hasError || (this._touched && !control.validity.valid);
    this.toggleAttribute('invalid', invalid);
    this.toggleAttribute('has-error', hasError);
    control.setAttribute('aria-invalid', String(invalid));
  }

  // ---- Event handlers for subclasses ---------------------------------------

  /** Wire to the native control's `input` event. */
  protected handleInput(e: Event) {
    this.value = (e.target as NativeControl).value;
  }

  /** Wire to the native control's `change` event; re-dispatches it from the host (native `change` isn't composed). */
  protected handleChange(e: Event) {
    this.value = (e.target as NativeControl).value;
    this._touched = true;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private _onInvalid = () => {
    this._touched = true;
  };

  private _hasSlotted(name: 'label' | 'description' | 'error') {
    return this._slotted[name];
  }

  private _onSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const name = slot.name as 'label' | 'description' | 'error';
    const has = slot.assignedNodes({ flatten: true })
      .some(n => (n.nodeType === Node.TEXT_NODE ? !!n.textContent?.trim() : true));
    if (this._slotted[name] !== has) this._slotted = { ...this._slotted, [name]: has };
  }

  // ---- Rendering -----------------------------------------------------------

  /** `aria-describedby` value for the native control */
  protected get describedBy(): string {
    const ids: string[] = [];
    if (this.description || this._slotted.description) ids.push(`${this.fieldId}-description`);
    if (this.showCounter) ids.push(`${this.fieldId}-counter`);
    if (this.shownError || this._slotted.error) ids.push(`${this.fieldId}-inline-error-message`);
    return ids.join(' ');
  }

  /** ID the native control must carry so the label points at it */
  protected get controlId(): string {
    return `${this.fieldId}-control`;
  }

  /** The `n/max` counter, linked to the control through `aria-describedby` (not a live region) */
  protected renderCounter(): TemplateResult | typeof nothing {
    if (!this.showCounter) return nothing;
    const length = this.value.length;
    return html`
      <span class="counter" part="counter" id="${this.fieldId}-counter" ?data-over=${length > (this.maxlength ?? 0)}>
        ${length}/${this.maxlength}
      </span>
    `;
  }

  /**
   * Wraps the subclass's native control in the field anatomy. The control must
   * have `id=${this.controlId}`, `class="control"`,
   * `aria-label=${ifDefined(this.accessibleLabel)}` and
   * `aria-describedby=${this.describedBy || nothing}`.
   */
  protected renderField(control: TemplateResult): TemplateResult {
    const hasLabel = !!this.label || this._slotted.label;
    const hasDescription = !!this.description || this._slotted.description;
    const hasError = !!this.shownError || this._slotted.error;
    return html`
      <label class="label" part="label" id="${this.fieldId}-label" for=${this.controlId} ?hidden=${!hasLabel}>
        <slot name="label" @slotchange=${this._onSlotChange}>${this.label}</slot>
      </label>
      <span class="control-wrap" part="control-wrap">
        ${control}
        <span class="loader" aria-hidden="true"><span></span><span></span><span></span></span>
      </span>
      <span class="meta" part="meta" ?hidden=${!hasDescription && !this.showCounter}>
        <span class="description" part="description" id="${this.fieldId}-description" ?hidden=${!hasDescription}>
          <slot name="description" @slotchange=${this._onSlotChange}>${this.description}</slot>
        </span>
        ${this.renderCounter()}
      </span>
      <span
        class="error-message"
        part="error-message"
        id="${this.fieldId}-inline-error-message"
        role=${hasError ? 'alert' : nothing}
        ?hidden=${!hasError}
      >
        <slot name="error" @slotchange=${this._onSlotChange}>${this.shownError}</slot>
      </span>
    `;
  }
}
