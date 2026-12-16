import { html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { MinisFormField } from '../field/form-field.js';
import { inputStyles } from './input.styles.js';

export type InputType = 'text' | 'email' | 'tel' | 'url' | 'number' | 'search' | 'date' | 'time';

/**
 * Mini*S Input
 *
 * Single-line text field with the production skin (slevomat `_base.styl`) on
 * Mini*S tokens: default / hover / focus / invalid / disabled / readonly /
 * loading, sizes `md` (responsive) and `lg` (production `.input--big`).
 * With `maxlength`, the `counter` attribute shows an `n/max` counter on the
 * description row (off by default: codes and phone numbers don't need one).
 *
 * Carries the shared field anatomy (label, description, inline error message)
 * from `MinisFormField`, and is form-associated: submits `value` under `name`,
 * resets, follows `<fieldset disabled>`, and reports the native validity.
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>`
 * @csspart control - The native `<input>`
 * @csspart description - The help text
 * @csspart counter - The `n/max` character counter (`counter` + `maxlength`)
 * @csspart error-message - The inline error box
 * @fires input - Native, on every keystroke (composed)
 * @fires change - On commit (blur after editing, Enter, picker choice)
 *
 * @example
 * ```html
 * <minis-input label="E-mail" type="email" name="email" required></minis-input>
 * <minis-input label="Kód" size="lg" error="Kód nesouhlasí"></minis-input>
 * ```
 */
@customElement('minis-input')
export class MinisInput extends MinisFormField {
  static styles = inputStyles;

  /** Native input type. Password has its own session (plan 036, #6). */
  @property({ type: String, reflect: true })
  type: InputType = 'text';

  @property({ type: String }) autocomplete?: string;
  @property({ type: String }) inputmode?: string;
  @property({ type: String }) pattern?: string;
  @property({ type: String }) min?: string;
  @property({ type: String }) max?: string;
  @property({ type: String }) step?: string;
  @property({ type: Number }) minlength?: number;

  @query('input')
  private _input!: HTMLInputElement | null;

  protected get control() {
    return this._input;
  }

  /** Selects the text (like `HTMLInputElement.select()`) */
  select() {
    this._input?.select();
  }

  render() {
    return this.renderField(html`
      <input
        id=${this.controlId}
        class="control"
        part="control"
        type=${this.type}
        name=${ifDefined(this.name)}
        .value=${live(this.value)}
        placeholder=${ifDefined(this.placeholder)}
        autocomplete=${ifDefined(this.autocomplete as HTMLInputElement['autocomplete'] | undefined)}
        inputmode=${ifDefined(this.inputmode)}
        pattern=${ifDefined(this.pattern)}
        min=${ifDefined(this.min)}
        max=${ifDefined(this.max)}
        step=${ifDefined(this.step)}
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
      />
    `);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-input': MinisInput;
  }
}
