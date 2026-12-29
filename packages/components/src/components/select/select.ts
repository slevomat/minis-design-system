import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { MinisFormField } from '../field/form-field.js';
import { selectStyles } from './select.styles.js';

/** Text of production's empty first option (`<option value="">Vyberte</option>`). */
const DEFAULT_PLACEHOLDER = 'Vyberte';

/**
 * Mini*S Select
 *
 * Native `<select>` with the production skin (slevomat `_base.styl`) on Mini*S
 * tokens: default / hover / focus / invalid / disabled / readonly / loading,
 * sizes `md` (responsive) and `lg` (production `.select--big`). The arrow is
 * the native OS arrow, as on every production select (owner, 2026-12-16).
 *
 * Options are the element's light-DOM `<option>` / `<optgroup>` children,
 * mirrored into the shadow `<select>` and kept in sync (add, remove or edit
 * them at any time). `placeholder` adds production's empty first option.
 *
 * Carries the shared field anatomy (label, description, inline error message)
 * from `MinisFormField` and is form-associated: submits `value` under `name`,
 * resets, follows `<fieldset disabled>`, and reports the native validity
 * (`required` + `placeholder` → "please select").
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>`
 * @csspart control - The native `<select>`
 * @csspart description - The help text
 * @csspart error-message - The inline error box
 * @fires input - Native, when the selection changes (composed)
 * @fires change - When the selection changes
 *
 * @example
 * ```html
 * <minis-select label="Země" name="country" placeholder required>
 *   <option value="cz">Česko</option>
 *   <option value="sk">Slovensko</option>
 * </minis-select>
 * ```
 */
@customElement('minis-select')
export class MinisSelect extends MinisFormField {
  static styles = selectStyles;

  /** Native `autocomplete` token (`country`, `tel-country-code`…) */
  @property({ type: String }) autocomplete?: string;

  @query('select')
  private _select!: HTMLSelectElement | null;

  /** Bumped by the MutationObserver whenever the light-DOM options change. */
  @state()
  private _optionsVersion = 0;

  private _observer?: MutationObserver;

  private _mirrored = false;

  protected get control() {
    return this._select;
  }

  /** The mirrored `<option>` elements (incl. the placeholder), like `HTMLSelectElement.options` */
  get options(): HTMLOptionsCollection | undefined {
    return this._select?.options;
  }

  /** Index of the selected option (incl. the placeholder), like `HTMLSelectElement.selectedIndex` */
  get selectedIndex(): number {
    return this._select?.selectedIndex ?? -1;
  }

  /** Text of the selected option — handy for summaries ("Česko") */
  get selectedText(): string {
    const select = this._select;
    return select && select.selectedIndex >= 0 ? select.options[select.selectedIndex].text : '';
  }

  connectedCallback() {
    super.connectedCallback();
    // Host attribute changes (size, invalid…) are not option changes.
    this._observer = new MutationObserver(records => {
      if (records.some(r => r.target !== this || r.type === 'childList')) this._optionsVersion++;
    });
    this._observer.observe(this, { childList: true, subtree: true, attributes: true, characterData: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._observer?.disconnect();
  }

  protected updated(changed: PropertyValues) {
    const select = this._select;
    if (select) {
      if (!this._mirrored || changed.has('_optionsVersion') || changed.has('placeholder')) {
        this._mirrorOptions(select);
        this._mirrored = true;
      }
      if (select.value !== this.value || select.selectedIndex === -1) this._applyValue(select);
    }
    super.updated(changed);
  }

  /** Rebuilds the shadow `<select>` from the placeholder + light-DOM options. */
  private _mirrorOptions(select: HTMLSelectElement) {
    const nodes: Node[] = [];
    if (this.placeholder !== undefined) {
      const empty = document.createElement('option');
      empty.value = '';
      empty.textContent = this.placeholder || DEFAULT_PLACEHOLDER;
      nodes.push(empty);
    }
    for (const child of Array.from(this.children)) {
      if (child instanceof HTMLOptionElement || child instanceof HTMLOptGroupElement) {
        nodes.push(child.cloneNode(true));
      }
    }
    select.replaceChildren(...nodes);
  }

  /**
   * Selects `value`. When no option has that value (first render without a
   * `value`, a reset, a removed option) it falls back like a native select:
   * the option marked `selected` in the markup, else the first one — and
   * takes that as the new `value`.
   */
  private _applyValue(select: HTMLSelectElement) {
    select.value = this.value;
    if (select.selectedIndex === -1 && select.options.length) {
      const fallback = Array.from(select.options).findIndex(o => o.defaultSelected);
      select.selectedIndex = Math.max(fallback, 0);
    }
    if (select.selectedIndex !== -1 && this.value !== select.value) this.value = select.value;
  }

  protected handleChange(e: Event) {
    // A native <select> ignores `readonly`; Mini*S honours it by undoing the change.
    if (this.readonly) {
      (e.target as HTMLSelectElement).value = this.value;
      return;
    }
    super.handleChange(e);
  }

  protected handleInput(e: Event) {
    if (this.readonly) return;
    super.handleInput(e);
  }

  private _onMouseDown(e: MouseEvent) {
    if (this.readonly) e.preventDefault();
  }

  render() {
    return this.renderField(html`
      <select
        id=${this.controlId}
        class="control"
        part="control"
        name=${ifDefined(this.name)}
        autocomplete=${ifDefined(this.autocomplete as HTMLSelectElement['autocomplete'] | undefined)}
        ?required=${this.required}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        aria-readonly=${this.readonly ? 'true' : nothing}
        aria-label=${ifDefined(this.accessibleLabel)}
        aria-describedby=${this.describedBy || nothing}
        aria-busy=${this.loading ? 'true' : nothing}
        @mousedown=${this._onMouseDown}
        @input=${this.handleInput}
        @change=${this.handleChange}
      ></select>
    `);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-select': MinisSelect;
  }
}
