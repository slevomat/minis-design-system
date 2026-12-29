import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { keyed } from 'lit/directives/keyed.js';
import { live } from 'lit/directives/live.js';
import { MinisFormField } from '../field/form-field.js';
import type { MinisSelect } from '../select/select.js';
import '../select/select.js';
import { phoneInputStyles } from './phone-input.styles.js';

interface PrefixOption {
  value: string;
  label: string;
  selected: boolean;
}

/** Production `phone.allowedCountries.local` on slevomat.cz. */
const DEFAULT_PREFIXES: PrefixOption[] = [
  { value: '420', label: '+420', selected: false },
  { value: '421', label: '+421', selected: false },
];

/** Production `PhoneNumberInput::PATTERN_NUMBER` */
const NUMBER_PATTERN = '[\\d ]*';

const digits = (text: string) => text.replace(/\D/g, '');

/**
 * Mini*S Phone input
 *
 * Country prefix (`<minis-select>`) and a number field under one label, as
 * production's `PhoneNumberInput` renders them in the checkout and account
 * forms. The two parts stay separate, like in production: `phonePrefix` and `value`
 * (the number), submitted as `name[prefix]` and `name[number]`.
 *
 * Prefixes are light-DOM `<option>` children (default: +420, +421); the first
 * one, or the one marked `selected`, is the default. A full international
 * number (`+421 905…`, `00421 905…`) that is pasted, autofilled, typed or set
 * as `value` is split into prefix and number when its prefix is in the list.
 *
 * Label, description, error message, validity and form plumbing come from
 * `MinisFormField` and belong to the number.
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>` (points at the number)
 * @csspart prefix - The prefix `<minis-select>`
 * @csspart control - The native number `<input>`
 * @csspart description - The help text
 * @csspart error-message - The inline error box
 * @fires input - On every keystroke and when the prefix changes (composed)
 * @fires change - On commit of the number, or when the prefix changes
 *
 * @example
 * ```html
 * <minis-phone-input label="Telefon" name="phone" required></minis-phone-input>
 * ```
 */
@customElement('minis-phone-input')
export class MinisPhoneInput extends MinisFormField {
  static styles = phoneInputStyles;

  /** No delegatesFocus: it would send a click on the help text or a gap to the prefix. `focus()` goes to the number. */
  static shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: false };

  /** Accessible name of the prefix select */
  @property({ type: String, attribute: 'prefix-label' })
  prefixLabel = 'Předvolba';

  @query('input')
  private _input!: HTMLInputElement | null;

  @state()
  private _options: PrefixOption[] = DEFAULT_PREFIXES;

  private _prefix = '';

  private _defaultPrefix = '';

  /** True while the user is typing: a typed "+420…" is split on commit, not mid-word. */
  private _typing = false;

  private _observer?: MutationObserver;

  constructor() {
    super();
    this.maxlength = 30; // production setMaxlength(30)
  }

  /**
   * Selected prefix: the option's `value`. Accepts it with or without "+".
   * Unknown or unset falls back to the `selected` option, else the first.
   * Attribute `prefix`; the property has its own name because `Element.prefix` is taken by the DOM.
   */
  @property({ type: String, attribute: 'prefix', noAccessor: true })
  get phonePrefix(): string {
    const options = this._options;
    const wanted = digits(this._prefix);
    return ((wanted && options.find(o => digits(o.value) === wanted))
      || options.find(o => o.selected)
      || options[0]).value;
  }

  set phonePrefix(value: string) {
    const old = this._prefix;
    this._prefix = value ?? '';
    this.requestUpdate('phonePrefix', old);
  }

  /** The whole number as `+420777123456`; empty while the number is empty. */
  get internationalNumber(): string {
    const number = digits(this.value);
    return number ? `+${digits(this.phonePrefix)}${number}` : '';
  }

  protected get control() {
    return this._input;
  }

  connectedCallback() {
    super.connectedCallback();
    this._defaultPrefix = this.getAttribute('prefix') ?? this._prefix;
    this._readOptions();
    this._observer = new MutationObserver(records => {
      // Host attribute changes (size, invalid…) are not option changes.
      if (records.some(r => r.target !== this || r.type === 'childList')) this._readOptions();
    });
    this._observer.observe(this, { childList: true, subtree: true, attributes: true, characterData: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._observer?.disconnect();
  }

  /** Focuses the number */
  focus(options?: FocusOptions) {
    this._input?.focus(options);
  }

  formResetCallback() {
    super.formResetCallback();
    this.phonePrefix = this._defaultPrefix;
  }

  formStateRestoreCallback(state: string | File | FormData | null) {
    if (!(state instanceof FormData)) return;
    this.phonePrefix = String(state.get('prefix') ?? '');
    this.value = String(state.get('number') ?? '');
  }

  private _readOptions() {
    const options = Array.from(this.querySelectorAll('option'), o => ({
      value: o.value,
      label: o.text,
      selected: o.defaultSelected,
    }));
    this._options = options.length ? options : DEFAULT_PREFIXES;
  }

  protected willUpdate(changed: PropertyValues) {
    super.willUpdate(changed);
    // A value set from outside differs from what is in the field, so it is never "typing".
    const typing = this._typing && this.value === this._input?.value;
    if (!typing && (changed.has('value') || changed.has('_options'))) this._splitInternational();
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (changed.has('phonePrefix') || changed.has('name') || changed.has('_options')) this.syncFormValue();
  }

  /** Submits the two parts under production's names; the state copy survives back/forward navigation. */
  protected syncFormValue() {
    const state = new FormData();
    state.set('prefix', this.phonePrefix);
    state.set('number', this.value);
    if (!this.name) {
      this.internals.setFormValue(null, state);
      return;
    }
    const data = new FormData();
    data.set(`${this.name}[prefix]`, this.phonePrefix);
    data.set(`${this.name}[number]`, this.value);
    this.internals.setFormValue(data, state);
  }

  /** "+421 905 123 456" / "00421…" → prefix 421, number "905 123 456". Unknown prefixes stay as typed. */
  private _splitInternational() {
    const international = /^\s*(?:\+|00)\s*(\d.*)$/.exec(this.value);
    if (!international) return;
    const rest = international[1];
    const match = this._options
      .filter(o => digits(o.value) && digits(rest).startsWith(digits(o.value)))
      .sort((a, b) => digits(b.value).length - digits(a.value).length)[0];
    if (!match) return;
    // Drop the prefix digits, wherever the separators are ("+42 0777…").
    let left = digits(match.value).length;
    const number = rest.replace(/\d/g, d => (left-- > 0 ? '' : d));
    this.phonePrefix = match.value;
    this.value = number.replace(/[\s().\-/]+/g, ' ').trim();
  }

  protected handleInput(e: Event) {
    super.handleInput(e);
    const type = (e as InputEvent).inputType ?? '';
    this._typing = type.startsWith('insertText') || type.startsWith('insertComposition') || type.startsWith('delete');
    if (!this._typing) this._splitInternational();
  }

  protected handleChange(e: Event) {
    this._typing = false;
    this.value = (e.target as HTMLInputElement).value;
    this._splitInternational();
    this._touched = true;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private _onPrefixInput(e: Event) {
    this.phonePrefix = (e.currentTarget as MinisSelect).value;
  }

  private _onPrefixChange(e: Event) {
    e.stopPropagation();
    this.phonePrefix = (e.currentTarget as MinisSelect).value;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  render() {
    const hasLabel = !this.accessibleLabel;
    return this.renderField(html`
      <span
        class="phone"
        role="group"
        aria-labelledby=${hasLabel ? `${this.fieldId}-label` : nothing}
        aria-label=${ifDefined(this.accessibleLabel)}
      >
        ${keyed(this._options, html`
          <minis-select
            class="prefix"
            part="prefix"
            aria-label=${this.prefixLabel}
            autocomplete="tel-country-code"
            size=${this.size}
            .value=${live(this.phonePrefix)}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            @input=${this._onPrefixInput}
            @change=${this._onPrefixChange}
          >${this._options.map(o => html`<option value=${o.value}>${o.label}</option>`)}</minis-select>
        `)}
        <input
          id=${this.controlId}
          class="control"
          part="control"
          type="tel"
          inputmode="numeric"
          autocomplete="tel-national"
          pattern=${NUMBER_PATTERN}
          maxlength=${ifDefined(this.maxlength)}
          .value=${live(this.value)}
          placeholder=${ifDefined(this.placeholder)}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          aria-label=${ifDefined(this.accessibleLabel)}
          aria-describedby=${this.describedBy || nothing}
          aria-busy=${this.loading ? 'true' : nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
      </span>
    `);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-phone-input': MinisPhoneInput;
  }
}
