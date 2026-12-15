import { LitElement, html } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { breadcrumbsStyles, breadcrumbsItemStyles } from './breadcrumbs.styles.js';
import '@minis/icons';

/**
 * Mini*S Breadcrumbs Item
 *
 * One step of the trail inside `<minis-breadcrumbs>`. Renders a link when
 * `href` is set; the last item is the current page and always renders as
 * plain text with `aria-current="page"`. The chevron before every item but
 * the first is drawn by the item itself.
 *
 * @slot - Label text
 */
@customElement('minis-breadcrumbs-item')
export class MinisBreadcrumbsItem extends LitElement {
  static styles = breadcrumbsItemStyles;

  /** Destination URL. Ignored on the current (last) item. */
  @property({ type: String, reflect: true })
  href = '';

  /** Set by `<minis-breadcrumbs>` on the first item (no chevron) — never write it yourself. */
  @property({ type: Boolean, reflect: true })
  first = false;

  /** Set by `<minis-breadcrumbs>` on the last item (the current page) — never write it yourself. */
  @property({ type: Boolean, reflect: true })
  current = false;

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'listitem');
  }

  render() {
    const separator = html`<span class="separator" aria-hidden="true">
      <minis-icon name="arrow-right" size="10"></minis-icon>
    </span>`;
    const label =
      this.href && !this.current
        ? html`<a class="label" href=${this.href} part="link"><slot></slot></a>`
        : html`<span class="label" part="current" aria-current=${this.current ? 'page' : 'false'}><slot></slot></span>`;
    return html`${separator}${label}`;
  }
}

/**
 * Mini*S Breadcrumbs
 *
 * The trail from the home page to the current page, as on production's deal
 * detail and listing pages. One line that scrolls sideways below desktop
 * (scrolled to the end on load, so the current page shows, with fades on the
 * edges that have more), wrapping from desktop up. An optional `action` slot
 * holds a trailing control such as the save toggle on a deal detail.
 *
 * @slot        - `<minis-breadcrumbs-item>` elements, home first, current page last
 * @slot action - Trailing control, e.g. `<minis-tag variant="toggle">` (save)
 *
 * @example
 * ```html
 * <minis-breadcrumbs>
 *   <minis-breadcrumbs-item href="/cestovani">Cestování</minis-breadcrumbs-item>
 *   <minis-breadcrumbs-item href="/cestovani/wellness">Wellness</minis-breadcrumbs-item>
 *   <minis-breadcrumbs-item>Hotel Marvelous</minis-breadcrumbs-item>
 * </minis-breadcrumbs>
 * ```
 */
@customElement('minis-breadcrumbs')
export class MinisBreadcrumbs extends LitElement {
  static styles = breadcrumbsStyles;

  /** Accessible name of the `<nav>` landmark. */
  @property({ type: String })
  label = 'Drobečková navigace';

  /** Reflected when the `action` slot has content — never write it yourself. */
  @property({ type: Boolean, reflect: true, attribute: 'has-action' })
  hasAction = false;

  @state() private _fadeStart = false;
  @state() private _fadeEnd = false;

  @query('.scroller') private _scroller!: HTMLElement;

  private _resizeObserver?: ResizeObserver;

  /** Keep the trail scrolled to the end (the current page) until the user scrolls it. */
  private _pinEnd = true;

  firstUpdated() {
    this._resizeObserver = new ResizeObserver(() => this._settle());
    this._resizeObserver.observe(this._scroller);
    const release = () => {
      this._pinEnd = false;
    };
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      this._scroller.addEventListener(type, release, { passive: true, once: true });
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._resizeObserver?.disconnect();
  }

  private _onItemsChange(e: Event) {
    const items = (e.target as HTMLSlotElement)
      .assignedElements({ flatten: true })
      .filter((el): el is MinisBreadcrumbsItem => el instanceof MinisBreadcrumbsItem);
    items.forEach((item, i) => {
      item.first = i === 0;
      item.current = i === items.length - 1;
    });
    requestAnimationFrame(() => this._settle());
  }

  /** Like production (js-horizontal-overflow-indicator-start-at-end): show the current page. */
  private _settle() {
    if (this._pinEnd && this._scroller) this._scroller.scrollLeft = this._scroller.scrollWidth;
    this._updateFades();
  }

  private _onActionChange(e: Event) {
    this.hasAction = (e.target as HTMLSlotElement).assignedElements({ flatten: true }).length > 0;
  }

  private _updateFades() {
    const el = this._scroller;
    if (!el) return;
    this._fadeStart = el.scrollLeft > 1;
    this._fadeEnd = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
  }

  render() {
    return html`
      <nav aria-label=${this.label}>
        <div class="fade fade--start ${this._fadeStart ? 'visible' : ''}"></div>
        <div class="scroller" role="list" @scroll=${this._updateFades}>
          <slot @slotchange=${this._onItemsChange}></slot>
        </div>
        <div class="fade fade--end ${this._fadeEnd ? 'visible' : ''}"></div>
      </nav>
      <div class="action"><slot name="action" @slotchange=${this._onActionChange}></slot></div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-breadcrumbs': MinisBreadcrumbs;
    'minis-breadcrumbs-item': MinisBreadcrumbsItem;
  }
}
