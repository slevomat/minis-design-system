import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { radioStyles, radioGroupStyles } from './radio.styles.js';

/**
 * Mini*S Radio
 *
 * One option of a `<minis-radio-group>`. Production look: the native 16 × 16
 * radio of `_base.styl` (accent colour, white face in both modes) with the
 * label 6px to its right.
 *
 * A radio carries no form value of its own — the group owns `name`, `value`,
 * `required`, reset and `<fieldset disabled>`. Clicking a radio (or its label)
 * selects it; the group keeps exactly one selected.
 *
 * @slot - Label text
 * @fires minis-radio-select - Internal: asks the parent group to select this radio.
 *
 * @example
 * ```html
 * <minis-radio-group name="delivery" value="post">
 *   <minis-radio value="post">Post</minis-radio>
 *   <minis-radio value="pickup">Pickup point</minis-radio>
 * </minis-radio-group>
 * ```
 */
@customElement('minis-radio')
export class MinisRadio extends LitElement {
  static styles = radioStyles;

  /** Value submitted by the group while this radio is selected */
  @property({ type: String, reflect: true })
  value = '';

  /** Selected state — managed by the group; set it on the group's `value` instead */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** Disables this option only (the group's `disabled` disables all of them) */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'radio');
    if (!this.hasAttribute('tabindex')) this.tabIndex = -1;
    this.addEventListener('click', this._onClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._onClick);
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has('checked')) {
      this.setAttribute('aria-checked', String(this.checked));
    }
    if (changed.has('disabled')) {
      this.setAttribute('aria-disabled', String(this.disabled));
    }
  }

  private _onClick = () => {
    if (this.disabled) return;
    this.dispatchEvent(new CustomEvent('minis-radio-select', { bubbles: true, composed: true }));
  };

  render() {
    return html`
      <span class="circle" part="circle"><span class="dot"></span></span>
      <span class="label" part="label"><slot></slot></span>
    `;
  }
}

/**
 * Mini*S Radio Group
 *
 * Owns a set of `<minis-radio>` options: the selected `value`, form
 * submission (ElementInternals), `required`, form reset and
 * `<fieldset disabled>`. Keyboard follows the WAI-ARIA radio group pattern:
 * one Tab stop (the selected option, else the first enabled one), arrow keys
 * move and select, wrapping at the ends; Space selects the focused option.
 *
 * `variant="list"` is production's `.settings-form__radios`: a bordered box,
 * one option per row, rows divided by a separator, the selected label bold.
 *
 * @slot - `<minis-radio>` elements
 * @fires change - Fires when the user selects an option. `detail: { value: string }`
 *
 * @example
 * ```html
 * <form>
 *   <minis-radio-group name="size" label="Room" required>
 *     <minis-radio value="single">Single</minis-radio>
 *     <minis-radio value="double">Double</minis-radio>
 *   </minis-radio-group>
 * </form>
 * ```
 */
@customElement('minis-radio-group')
export class MinisRadioGroup extends LitElement {
  static styles = radioGroupStyles;
  static formAssociated = true;

  /** Form field name */
  @property({ type: String, reflect: true })
  name?: string;

  /** Value of the selected radio; empty string = nothing selected */
  @property({ type: String })
  value = '';

  /** Visible group label (also the accessible name) */
  @property({ type: String })
  label?: string;

  /** A selection is required for the form to submit */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Disables every option */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** `vertical` (default) stacks options; `horizontal` puts them in a wrapping row */
  @property({ type: String, reflect: true })
  orientation: 'vertical' | 'horizontal' = 'vertical';

  /** `default` = bare radios; `list` = production's bordered settings list */
  @property({ type: String, reflect: true })
  variant: 'default' | 'list' = 'default';

  private _internals = this.attachInternals();

  /** Initial value, restored on form reset */
  private _defaultValue = '';

  /** Whether the group is disabled by an ancestor fieldset (kept apart from the attribute) */
  private _fieldsetDisabled = false;

  connectedCallback() {
    super.connectedCallback();
    this._defaultValue = this.value;
    this.setAttribute('role', 'radiogroup');
    this.addEventListener('minis-radio-select', this._onRadioSelect as EventListener);
    this.addEventListener('keydown', this._onKeydown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('minis-radio-select', this._onRadioSelect as EventListener);
    this.removeEventListener('keydown', this._onKeydown);
  }

  /** The `<minis-radio>` children, in document order */
  get radios(): MinisRadio[] {
    return Array.from(this.querySelectorAll('minis-radio'));
  }

  get form(): HTMLFormElement | null {
    return this._internals.form;
  }

  get validity(): ValidityState {
    return this._internals.validity;
  }

  checkValidity(): boolean {
    return this._internals.checkValidity();
  }

  reportValidity(): boolean {
    return this._internals.reportValidity();
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has('value') || changed.has('disabled') || changed.has('required') || changed.has('variant')) {
      this._sync();
    }
    if (changed.has('label')) {
      if (this.label) this.setAttribute('aria-label', this.label);
      else this.removeAttribute('aria-label');
    }
    if (changed.has('required')) {
      this.setAttribute('aria-required', String(this.required));
    }
    if (changed.has('disabled')) {
      this.setAttribute('aria-disabled', String(this._isDisabled));
    }
  }

  /** Called by the browser on `form.reset()` */
  formResetCallback() {
    this.value = this._defaultValue;
  }

  /** Called by the browser when an ancestor `<fieldset>` is (un)disabled */
  formDisabledCallback(disabled: boolean) {
    this._fieldsetDisabled = disabled;
    this.toggleAttribute('fieldset-disabled', disabled);
    this.setAttribute('aria-disabled', String(this._isDisabled));
    this._sync();
  }

  /** Called by the browser when restoring form state (back/forward cache, autofill) */
  formStateRestoreCallback(state: string | null) {
    this.value = state ?? '';
  }

  private get _isDisabled(): boolean {
    return this.disabled || this._fieldsetDisabled;
  }

  private _isEnabled(radio: MinisRadio): boolean {
    return !this._isDisabled && !radio.disabled;
  }

  /** Push `value` / disabled state down to the radios, update form value, validity and tab stop */
  private _sync() {
    const radios = this.radios;
    let selected: MinisRadio | undefined;
    for (const radio of radios) {
      radio.checked = this.value !== '' && radio.value === this.value;
      if (radio.checked) selected = radio;
      radio.toggleAttribute('group-disabled', this._isDisabled);
      radio.toggleAttribute('list-item', this.variant === 'list');
      radio.toggleAttribute('list-divider', this.variant === 'list' && radio !== radios[0]);
    }

    this._internals.setFormValue(selected ? this.value : null, this.value);

    const anchor = selected ?? radios[0];
    if (this.required && !selected) {
      this._internals.setValidity({ valueMissing: true }, 'Please select one of these options.', anchor);
    } else {
      this._internals.setValidity({});
    }

    // Roving tabindex: one Tab stop — the selected radio, else the first enabled one.
    const tabStop = selected && this._isEnabled(selected)
      ? selected
      : radios.find(r => this._isEnabled(r));
    for (const radio of radios) {
      radio.tabIndex = radio === tabStop ? 0 : -1;
    }
  }

  private _select(radio: MinisRadio, focus: boolean) {
    if (!this._isEnabled(radio)) return;
    if (focus) radio.focus();
    if (radio.value === this.value) return;
    this.value = radio.value;
    this._sync();
    this.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      composed: true,
      detail: { value: this.value },
    }));
  }

  private _onRadioSelect = (e: Event) => {
    const radio = e.target as MinisRadio;
    if (radio.closest('minis-radio-group') !== this) return;
    e.stopPropagation();
    this._select(radio, true);
  };

  private _onKeydown = (e: KeyboardEvent) => {
    const current = (e.target as HTMLElement).closest('minis-radio') as MinisRadio | null;
    if (!current || this._isDisabled) return;

    if (e.key === ' ') {
      e.preventDefault();
      this._select(current, true);
      return;
    }

    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1
      : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1
        : 0;
    if (!step) return;
    e.preventDefault();

    const enabled = this.radios.filter(r => this._isEnabled(r));
    if (!enabled.length) return;
    const index = enabled.indexOf(current);
    const next = enabled[(index + step + enabled.length) % enabled.length];
    this._select(next, true);
  };

  private _onSlotChange() {
    this._sync();
  }

  render() {
    return html`
      ${this.label ? html`<span class="group-label" part="label" aria-hidden="true">${this.label}</span>` : ''}
      <div class="options" part="options">
        <slot @slotchange=${this._onSlotChange}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-radio': MinisRadio;
    'minis-radio-group': MinisRadioGroup;
  }
}
