import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { dealCardStyles } from './deal-card.styles.js';
import '../sale-label/sale-label.js';
import '../price-label/price-label.js';

export type DealCardUsage = 'list' | 'carousel';

const SLOTS = [
  'image', 'action', 'title', 'variants', 'rating', 'labels',
  'provider', 'location', 'distance', 'features',
] as const;
type SlotName = (typeof SLOTS)[number];

const LABEL_TAGS = new Set(['MINIS-SALE-LABEL', 'MINIS-PRICE-LABEL']);

/**
 * Mini*S Deal Card — **beta**
 *
 * Promotes a Slevomat deal in listings (`usage="list"`, default) and in
 * carousels / card grids (`usage="carousel"`). The page sends the same
 * markup in both; the card decides what to show.
 *
 * - **list** — no chrome. A container query on the card's own width switches
 *   density: from 400px the title is 18px and the photo has rounded corners;
 *   below 400px the title is 16px, the photo runs full-bleed with square
 *   corners and the texts and tag row get an 8px inset.
 * - **carousel** — bordered text box under the photo, 16px title; hides the
 *   `variants`, `distance` and `features` slots and sets `size="sm"` on the
 *   slotted `<minis-sale-label>` / `<minis-price-label>`.
 *
 * The card owns no outer spacing. The image is always 2:1.
 *
 * @slot image    - `<img>` (or `<picture>`), cropped to 2:1
 * @slot action   - Favourite button over the photo, outside the link
 * @slot title    - Deal name (rendered as a heading, see `heading-level`)
 * @slot variants - "3 varianty nabídky" (list only)
 * @slot rating   - Rating line
 * @slot labels   - `<minis-sale-label>` and `<minis-price-label>`
 * @slot provider - Provider name
 * @slot location - Location (with an icon)
 * @slot distance - Distance line (list only)
 * @slot features - `<minis-tag variant="clickable">` chips, outside the link (list only)
 *
 * @example
 * ```html
 * <minis-deal-card href="/deal/123">
 *   <img slot="image" src="…" alt="">
 *   <span slot="title">Luxusní apartmány v Beskydech</span>
 *   <minis-price-label slot="labels">5 960 Kč<span slot="stay">1 noc / 2 os.</span></minis-price-label>
 *   <span slot="provider">Apartmány Domovjanka</span>
 * </minis-deal-card>
 * ```
 */
@customElement('minis-deal-card')
export class MinisDealCard extends LitElement {
  static styles = dealCardStyles;

  /** `list` (default) or `carousel`. Figma `Card usage`. */
  @property({ type: String, reflect: true })
  usage: DealCardUsage = 'list';

  /** Deal URL. The photo and texts become one link; without it they are plain content. */
  @property({ type: String })
  href = '';

  /** Heading level of the title (2–6). */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel = 3;

  @state()
  private _filled = new Set<SlotName>();

  /** Labels whose `size` this card set, so `list` can give them back. */
  private _sizedLabels = new WeakSet<Element>();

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
    if (name === 'labels') this._applyLabelSize();
  }

  private _labels(): Element[] {
    const slot = this.renderRoot?.querySelector<HTMLSlotElement>('slot[name="labels"]');
    if (!slot) return [];
    return slot.assignedElements({ flatten: true }).flatMap((el) =>
      LABEL_TAGS.has(el.tagName) ? [el] : [...el.querySelectorAll('minis-sale-label, minis-price-label')],
    );
  }

  private _applyLabelSize() {
    for (const label of this._labels()) {
      if (this.usage === 'carousel') {
        if (label.getAttribute('size') !== 'sm') {
          label.setAttribute('size', 'sm');
          this._sizedLabels.add(label);
        }
      } else if (this._sizedLabels.has(label)) {
        label.setAttribute('size', 'md');
        this._sizedLabels.delete(label);
      }
    }
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has('usage')) this._applyLabelSize();
  }

  private _slot(name: SlotName) {
    return html`<slot name=${name} @slotchange=${this._onSlotChange}></slot>`;
  }

  private _has(name: SlotName) {
    return this._filled.has(name);
  }

  render() {
    const level = Math.min(6, Math.max(2, this.headingLevel));
    const hasInfo = this._has('provider') || this._has('location') || this._has('distance');
    const body = html`
      <div class="media">${this._slot('image')}</div>
      <div class="texts">
        <div class="title-block">
          <div class="title" role="heading" aria-level=${level}>${this._slot('title')}</div>
          <div class="variants" ?hidden=${!this._has('variants')}>${this._slot('variants')}</div>
          <div class="rating" ?hidden=${!this._has('rating')}>${this._slot('rating')}</div>
        </div>
        <div class="labels" ?hidden=${!this._has('labels')}>${this._slot('labels')}</div>
        <div class="info" ?hidden=${!hasInfo}>
          <div class="info-row" ?hidden=${!this._has('provider') && !this._has('location')}>
            ${this._slot('provider')}${this._slot('location')}
          </div>
          <div class="distance" ?hidden=${!this._has('distance')}>${this._slot('distance')}</div>
        </div>
      </div>
    `;
    return html`
      <article class="card" part="card">
        ${this.href
          ? html`<a class="link" part="link" href=${this.href}>${body}</a>`
          : html`<div class="link">${body}</div>`}
        <div class="action" ?hidden=${!this._has('action')}>${this._slot('action')}</div>
        <div class="features" ?hidden=${!this._has('features')}>${this._slot('features')}</div>
      </article>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-deal-card': MinisDealCard;
  }
}
