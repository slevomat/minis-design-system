import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '@minis/icons';
import { MinisFormField } from '../field/form-field.js';
import { searchStyles } from './search.styles.js';

/** Detail of the `search` event */
export interface SearchEventDetail {
  value: string;
}

/**
 * Mini*S Search
 *
 * The one search field Mini*S ships in place of production's three
 * (header `.header-search__form`, error page `.search__form`, filters
 * `.autocomplete--filters`). Owner's choice (plan 036, session 10a): the base
 * input skin of `<minis-input>` (sizes `md` / `lg`, hover, focus, error), a
 * leading magnifier as in the filters, a clear button, and an optional submit
 * button that takes the magnifier to the right and turns blue while the field
 * has focus (error page `--active`).
 *
 * The label is visually hidden by default — a search field is recognised by
 * its magnifier — but always reaches screen readers. `label-visible` shows it.
 *
 * Suggestions / results are not part of this component: `<minis-autocomplete>`
 * (plan 036, session 10b) wraps it and fills the `results` slot.
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @slot results - Reserved for suggestions (session 10b). Positioned under the field, full width.
 * @csspart label - The `<label>`
 * @csspart control - The native `<input type="search">`
 * @csspart icon - The leading magnifier
 * @csspart clear - The clear button
 * @csspart submit - The submit button
 * @csspart results - The box around the `results` slot
 * @csspart description - The help text
 * @csspart error-message - The inline error box
 * @fires input - Native, on every keystroke; also after clearing (composed)
 * @fires change - On commit (blur after editing)
 * @fires search - Enter or the submit button; `detail.value`. Cancelable: `preventDefault()` stops the form submit.
 * @fires clear - The clear button or Escape emptied the field
 *
 * @example
 * ```html
 * <minis-search label="Hledat" placeholder="Kam pojedete?"></minis-search>
 * <form action="/hledani"><minis-search name="q" label="Hledat" submit-label="Vyhledat"></minis-search></form>
 * ```
 */
@customElement('minis-search')
export class MinisSearch extends MinisFormField {
  static styles = searchStyles;

  /**
   * Turns on the submit button and is its accessible name (production
   * `{input send, value => 'Vyhledat'}`). The magnifier moves into the
   * button on the right.
   */
  @property({ type: String, attribute: 'submit-label' })
  submitLabel?: string;

  /** Accessible name of the clear button */
  @property({ type: String, attribute: 'clear-label' })
  clearLabel = 'Smazat';

  /** Shows the label above the field. By default it is visually hidden (still read by screen readers). */
  @property({ type: Boolean, reflect: true, attribute: 'label-visible' })
  labelVisible = false;

  @property({ type: String }) autocomplete?: string;
  @property({ type: Number }) minlength?: number;
  @property({ type: Number }) maxlength?: number;

  @query('input')
  private _input!: HTMLInputElement | null;

  protected get control() {
    return this._input;
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    this.toggleAttribute('has-value', !!this.value);
    this.toggleAttribute('has-submit', !!this.submitLabel);
  }

  /** Selects the text (like `HTMLInputElement.select()`) */
  select() {
    this._input?.select();
  }

  /** Empties the field, keeps focus in it, fires `input` and `clear`. */
  clear() {
    if (!this.value) return;
    this.value = '';
    if (this._input) this._input.value = '';
    this._input?.focus();
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new CustomEvent('clear', { bubbles: true, composed: true }));
  }

  /**
   * Fires `search`; unless it is cancelled, submits the surrounding form
   * (a shadow-root input can't do implicit submission itself).
   */
  submit() {
    if (this.disabled) return;
    const proceed = this.dispatchEvent(new CustomEvent<SearchEventDetail>('search', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { value: this.value },
    }));
    if (proceed) this.form?.requestSubmit();
  }

  private _onKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      this.submit();
    } else if (e.key === 'Escape' && this.value && !this.readonly) {
      e.preventDefault();
      this.clear();
    }
  }

  render() {
    const hasSubmit = !!this.submitLabel;
    const canClear = !!this.value && !this.disabled && !this.readonly && !this.loading;
    return this.renderField(html`
      <input
        id=${this.controlId}
        class="control"
        part="control"
        type="search"
        name=${ifDefined(this.name)}
        .value=${live(this.value)}
        placeholder=${ifDefined(this.placeholder)}
        autocomplete=${ifDefined(this.autocomplete as HTMLInputElement['autocomplete'] | undefined)}
        minlength=${ifDefined(this.minlength)}
        maxlength=${ifDefined(this.maxlength)}
        enterkeyhint="search"
        ?required=${this.required}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        aria-label=${ifDefined(this.accessibleLabel)}
        aria-describedby=${this.describedBy || nothing}
        aria-busy=${this.loading ? 'true' : nothing}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @keydown=${this._onKeydown}
      />
      ${hasSubmit ? nothing : html`
        <minis-icon class="icon" part="icon" name="search" size="16" aria-hidden="true"></minis-icon>
      `}
      <button
        class="clear"
        part="clear"
        type="button"
        aria-label=${this.clearLabel}
        ?hidden=${!canClear}
        @click=${() => this.clear()}
      >
        <minis-icon name="close" size="16" aria-hidden="true"></minis-icon>
      </button>
      ${hasSubmit ? html`
        <button
          class="submit"
          part="submit"
          type="button"
          aria-label=${this.submitLabel!}
          ?disabled=${this.disabled}
          @click=${() => this.submit()}
        >
          <minis-icon name="search" size="16" aria-hidden="true"></minis-icon>
        </button>
      ` : nothing}
      <div class="results" part="results"><slot name="results"></slot></div>
    `);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-search': MinisSearch;
  }
  interface HTMLElementEventMap {
    search: CustomEvent<SearchEventDetail>;
  }
}
