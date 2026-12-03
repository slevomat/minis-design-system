import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { saleLabelStyles } from './sale-label.styles.js';

export type SaleLabelSize = 'sm' | 'md';

/**
 * Mini*S Sale Label — **beta**
 *
 * The orange discount / urgency label on deal cards. One filled segment
 * (discount or bundle text), optionally followed by an outlined detail
 * segment (countdown, "Last minute", "First minute").
 *
 * The Figma `Content` variants map to which slots are filled — there is no
 * `type` attribute. Countdown text is static: the page renders it.
 *
 * @slot        - Main (filled) segment: "- 8 %", "Až 30 %", "Výhodný balíček"
 * @slot detail - Outlined second segment, optionally with a trailing icon.
 *                Empty → single-segment label.
 *
 * @example
 * ```html
 * <minis-sale-label>- 8 %</minis-sale-label>
 * <minis-sale-label>Až 7 %<span slot="detail">Last minute</span></minis-sale-label>
 * ```
 */
@customElement('minis-sale-label')
export class MinisSaleLabel extends LitElement {
  static styles = saleLabelStyles;

  /** `md` (default) on list cards, `sm` in carousels. Figma `Size`. */
  @property({ type: String, reflect: true })
  size: SaleLabelSize = 'md';

  @state()
  private _hasDetail = false;

  private _onDetailChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    this._hasDetail = slot.assignedNodes({ flatten: true }).length > 0;
  }

  render() {
    return html`
      <span class="label ${this._hasDetail ? 'label--split' : ''}">
        <span class="main"><slot></slot></span>
        <span class="detail" ?hidden=${!this._hasDetail}>
          <slot name="detail" @slotchange=${this._onDetailChange}></slot>
        </span>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-sale-label': MinisSaleLabel;
  }
}
