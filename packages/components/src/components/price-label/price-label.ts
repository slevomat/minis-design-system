import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { priceLabelStyles } from './price-label.styles.js';

export type PriceLabelSize = 'sm' | 'md';

/**
 * Mini*S Price Label — **beta**
 *
 * The blue price label on deal cards: the current price, optionally the
 * struck-through original price (the sale look), and an outlined segment
 * with the stay configuration ("1 noc / 2 os.").
 *
 * At `size="sm"` (carousels) the label shows the `stay-short` slot instead of
 * `stay` when one is given, so the page can send the same markup everywhere.
 *
 * @slot            - Current price, e.g. "2 190 Kč"
 * @slot original   - Original price, use `<s>`; filled → sale look
 * @slot stay       - Stay configuration (+ optional icon); empty → price only
 * @slot stay-short - Shorter stay text shown at `size="sm"`; falls back to `stay`
 *
 * @example
 * ```html
 * <minis-price-label>
 *   2 190 Kč
 *   <s slot="original">2 390 Kč</s>
 *   <span slot="stay">1 noc / 2 os.</span>
 *   <span slot="stay-short">1 noc</span>
 * </minis-price-label>
 * ```
 */
@customElement('minis-price-label')
export class MinisPriceLabel extends LitElement {
  static styles = priceLabelStyles;

  /** `md` (default) on list cards, `sm` in carousels. Figma `Size`. */
  @property({ type: String, reflect: true })
  size: PriceLabelSize = 'md';

  /**
   * Screen-reader text read before the original price, because a
   * strikethrough alone is not announced.
   */
  @property({ type: String, attribute: 'original-label' })
  originalLabel = 'Původní cena';

  @state() private _hasOriginal = false;
  @state() private _hasStay = false;
  @state() private _hasStayShort = false;

  private _filled(e: Event) {
    return (e.target as HTMLSlotElement).assignedNodes({ flatten: true }).length > 0;
  }

  render() {
    const short = this.size === 'sm' && this._hasStayShort;
    const showStay = this._hasStay || short;
    return html`
      <span class="label ${showStay ? 'label--split' : ''}">
        <span class="price">
          <span class="current"><slot></slot></span>
          <span class="original" ?hidden=${!this._hasOriginal}>
            <span class="visually-hidden">${this.originalLabel}</span>
            <slot name="original" @slotchange=${(e: Event) => { this._hasOriginal = this._filled(e); }}></slot>
          </span>
        </span>
        <span class="stay" ?hidden=${!showStay}>
          <slot name="stay" ?hidden=${short}
            @slotchange=${(e: Event) => { this._hasStay = this._filled(e); }}></slot>
          <slot name="stay-short" ?hidden=${!short}
            @slotchange=${(e: Event) => { this._hasStayShort = this._filled(e); }}></slot>
        </span>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-price-label': MinisPriceLabel;
  }
}
