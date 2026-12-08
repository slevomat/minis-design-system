import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { promoCardStyles } from './promo-card.styles.js';

export type PromoCardTheme = 'brand' | 'blue' | 'yellow' | 'pink' | 'green' | 'summer';

const SLOTS = ['image', 'headline', 'title', 'description'] as const;
type SlotName = (typeof SLOTS)[number];

/**
 * Mini*S Promo Card — **beta**
 *
 * A campaign banner that takes a Deal Card's slot in a **listing** row. Listings
 * only, never carousels. It uses the same spacing as `<minis-deal-card>` in
 * `usage="list"`, so the photo and title line up with the Deal Cards next to it.
 *
 * - The texts sit 8px in from both sides at every width; the photo spans the card.
 * - A container query on the card's own width: from 400px an 18px title and a
 *   rounded photo; below 400px a 16px title and a full-bleed square photo
 *   (Figma `Width` = `wide | narrow`).
 * - The `headline` is live brand text (Kensington / Bebas Neue, uppercase) on a
 *   cog-shaped badge in the corner of the photo. `theme` picks the badge colour;
 *   the text colour follows it (white on pink / green / blue, dark blue on brand /
 *   yellow / summer — same pairs as `<minis-page-header>`).
 *
 * The card owns no outer spacing. The image is always 2:1.
 *
 * @slot image       - `<img>` (or `<picture>`), cropped to 2:1
 * @slot headline    - Campaign name on the badge; keep it short, `<br>` allowed
 * @slot title       - Card title (rendered as a heading, see `heading-level`)
 * @slot description - One or two sentences, or the offer count ("128 nabídek")
 *
 * @example
 * ```html
 * <minis-promo-card href="/kampan/last-minute">
 *   <img slot="image" src="…" alt="">
 *   <span slot="headline">Last minute<br>pobyty<br>se slevou</span>
 *   <span slot="title">Klikněte a jeďte třeba hned. Tady mají volno.</span>
 *   <span slot="description">Prázdný diář? Užijte si spontánní únik z každodenní rutiny.</span>
 * </minis-promo-card>
 * ```
 */
@customElement('minis-promo-card')
export class MinisPromoCard extends LitElement {
  static styles = promoCardStyles;

  /** Badge colour. Figma has `pink` only (the default). */
  @property({ type: String, reflect: true })
  theme: PromoCardTheme = 'pink';

  /** Campaign URL. The whole card becomes one link; without it, plain content. */
  @property({ type: String })
  href = '';

  /** Heading level of the title (2–6). */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel = 3;

  @state()
  private _filled = new Set<SlotName>();

  private _onSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const name = slot.name as SlotName;
    const filled = slot.assignedNodes({ flatten: true }).some(
      (n) => n.nodeType === Node.ELEMENT_NODE || (n.textContent ?? '').trim() !== '',
    );
    if (filled !== this._filled.has(name)) {
      const next = new Set(this._filled);
      if (filled) next.add(name); else next.delete(name);
      this._filled = next;
    }
  }

  private _slot(name: SlotName) {
    return html`<slot name=${name} @slotchange=${this._onSlotChange}></slot>`;
  }

  render() {
    const level = Math.min(6, Math.max(2, this.headingLevel));
    const hasHeadline = this._filled.has('headline');
    const body = html`
      <div class="media">
        ${this._slot('image')}
        <div class="badge" ?hidden=${!hasHeadline} aria-hidden="true"></div>
        <div class="headline" ?hidden=${!hasHeadline}>${this._slot('headline')}</div>
      </div>
      <div class="texts">
        <div class="title-block">
          <div class="title" role="heading" aria-level=${level}>${this._slot('title')}</div>
        </div>
        <div class="description" ?hidden=${!this._filled.has('description')}>
          ${this._slot('description')}
        </div>
      </div>
    `;
    return html`
      <article class="card" part="card">
        ${this.href
          ? html`<a class="link" part="link" href=${this.href}>${body}</a>`
          : html`<div class="link">${body}</div>`}
      </article>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-promo-card': MinisPromoCard;
  }
}
