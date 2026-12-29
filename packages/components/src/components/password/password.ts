import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '@minis/icons';
import { MinisFormField } from '../field/form-field.js';
import { passwordStyles } from './password.styles.js';

/**
 * Mini*S Password
 *
 * Password field with a show / hide toggle and a Caps Lock hint, as on the
 * production login (`.login__password`, `js/login/password.ts`). Its own
 * element instead of `<minis-input type="password">` (owner, 2026-12-29).
 *
 * The value never leaves the component except through `value` and the form
 * submit: no event carries it, and it is not stored for the browser's
 * back / forward state restore (native password inputs aren't either).
 * Submitting or resetting the form hides the password again.
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>`
 * @csspart control - The native `<input>`
 * @csspart toggle - The show / hide button
 * @csspart caps-lock - The Caps Lock hint
 * @csspart description - The help text
 * @csspart error-message - The inline error box
 * @fires input - Native, on every keystroke (composed)
 * @fires change - On commit (blur after editing)
 *
 * @example
 * ```html
 * <minis-password label="Heslo" name="password" required></minis-password>
 * <minis-password label="Nové heslo" name="newPassword" autocomplete="new-password" minlength="8"></minis-password>
 * ```
 */
@customElement('minis-password')
export class MinisPassword extends MinisFormField {
  static styles = passwordStyles;

  /** Shows the password as plain text; the toggle flips it */
  @property({ type: Boolean, reflect: true })
  visible = false;

  /**
   * `current-password` for login, `new-password` for registration and password
   * change. Passed to the native input as is (`current-password webauthn` works).
   */
  @property({ type: String })
  autocomplete = 'current-password';

  @property({ type: Number }) minlength?: number;

  /** Accessible name of the toggle. It stays the same; `aria-pressed` carries the state. */
  @property({ type: String, attribute: 'toggle-label' })
  toggleLabel = 'Zobrazit heslo';

  /** Text of the Caps Lock hint */
  @property({ type: String, attribute: 'caps-lock-label' })
  capsLockLabel = 'Máte zapnutý Caps Lock.';

  @state()
  private _capsLock = false;

  @query('input')
  private _input!: HTMLInputElement | null;

  private _form: HTMLFormElement | null = null;

  protected get control() {
    return this._input;
  }

  /** Selects the text (like `HTMLInputElement.select()`) */
  select() {
    this._input?.select();
  }

  /** Called by the browser when the owner form changes */
  formAssociatedCallback(form: HTMLFormElement | null) {
    this._form?.removeEventListener('submit', this._hide);
    this._form = form;
    this._form?.addEventListener('submit', this._hide);
  }

  formResetCallback() {
    super.formResetCallback();
    this._hide();
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    // The base class would also keep the value as restorable session state.
    if (changed.has('value')) this.internals.setFormValue(this.value, null);
  }

  private _hide = () => {
    this.visible = false;
  };

  /** Swapping the input type can move the caret, so put the selection back. */
  private async _toggle() {
    const input = this._input;
    if (!input) return;
    const { selectionStart, selectionEnd, selectionDirection } = input;
    this.visible = !this.visible;
    await this.updateComplete;
    input.setSelectionRange(selectionStart, selectionEnd, selectionDirection ?? undefined);
  }

  /** A mouse or touch press must not take focus from the input; keyboard use is unaffected. */
  private _keepFocus(e: Event) {
    e.preventDefault();
  }

  /** Keyboard and mouse events both know the Caps Lock state; autofill's synthetic key events don't. */
  private _checkCapsLock(e: KeyboardEvent | MouseEvent) {
    if (typeof e.getModifierState === 'function') this._capsLock = e.getModifierState('CapsLock');
  }

  private _onKeydown(e: KeyboardEvent) {
    this._checkCapsLock(e);
    // An input in a shadow root can't do implicit submission itself.
    if (e.key === 'Enter' && !e.isComposing && !this.readonly) {
      e.preventDefault();
      this.form?.requestSubmit();
    }
  }

  private _onBlur() {
    this._capsLock = false;
  }

  render() {
    return html`
      ${this.renderField(html`
        <input
          id=${this.controlId}
          class="control"
          part="control"
          type=${this.visible ? 'text' : 'password'}
          name=${ifDefined(this.name)}
          .value=${live(this.value)}
          placeholder=${ifDefined(this.placeholder)}
          autocomplete=${this.autocomplete as HTMLInputElement['autocomplete']}
          autocapitalize="none"
          autocorrect="off"
          spellcheck="false"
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
          @keydown=${this._onKeydown}
          @keyup=${this._checkCapsLock}
          @mousedown=${this._checkCapsLock}
          @blur=${this._onBlur}
        />
        <button
          class="toggle"
          part="toggle"
          type="button"
          aria-label=${this.toggleLabel}
          aria-pressed=${this.visible ? 'true' : 'false'}
          aria-controls=${this.controlId}
          ?disabled=${this.disabled}
          @mousedown=${this._keepFocus}
          @click=${this._toggle}
        >
          <minis-icon name=${this.visible ? 'eye' : 'eye-off'} size="24" aria-hidden="true"></minis-icon>
        </button>
      `)}
      <span role="status">
        ${this._capsLock ? html`<span class="caps-lock" part="caps-lock">${this.capsLockLabel}</span>` : nothing}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-password': MinisPassword;
  }
}
