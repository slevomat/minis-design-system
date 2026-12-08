import { LitElement, html, svg, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { illustrationStyles } from './illustration.styles.js';
import { illustrations, type IllustrationName } from './illustration-registry.js';
import { cog } from './svg/cog.js';

export type { IllustrationName } from './illustration-registry.js';
/** xl 224 px (full screen) · lg 120 px (bottom sheet) · md 96 px (light sheet, default) · sm 64 px (card) */
export type IllustrationSize = 'sm' | 'md' | 'lg' | 'xl';
/**
 * none = drawing only, frame 400 × 400 · top = cog above the drawing, frame 400 × 457.
 * `centred` is a deprecated alias of `top`: the centred-cog version (500 × 500) was dropped on 2026-12-08.
 */
export type IllustrationCog = 'none' | 'top' | 'centred';

/** Cog scale: the cog path is drawn in a 184 × 184 box. */
const COG_BOX = 184;

/**
 * A static illustration from the Slevomat library — 16 pieces, optionally on the brand cog.
 * Decorative by default; give it a `label` when it carries meaning on its own.
 * New illustrations only come through `/minis:illustration` and the designer's review.
 */
@customElement('minis-illustration')
export class MinisIllustration extends LitElement {
  static styles = illustrationStyles;

  /** Which illustration. */
  @property({ type: String, reflect: true })
  name: IllustrationName = 'lightbulb';

  /** Width of the whole illustration (cog included): sm 64 · md 96 · lg 120 · xl 224 px. */
  @property({ type: String, reflect: true })
  size: IllustrationSize = 'md';

  /**
   * Brand cog: none (default) or on top of the drawing (`top`). No cog at sm.
   * The value `centred` is @deprecated — the centred-cog version is no longer in the library; it renders as `top`.
   */
  @property({ type: String, reflect: true })
  cog: IllustrationCog = 'none';

  /** Accessible name. Without it the illustration is decorative (aria-hidden). */
  @property({ type: String })
  label = '';

  private renderArt() {
    const entry = illustrations[this.name];
    if (!entry) return null;
    const { drawing, tint, topCogX } = entry;

    // `centred` is a deprecated alias of `top` (see IllustrationCog).
    if (this.cog === 'top' || this.cog === 'centred') {
      const s = 360 / COG_BOX;
      return {
        viewBox: '0 0 400 457',
        tint,
        body: svg`<g transform="translate(${topCogX} 0) scale(${s})">${cog}</g>
          <g transform="translate(0 57)">${drawing}</g>`,
      };
    }
    return { viewBox: '0 0 400 400', tint, body: drawing };
  }

  render() {
    const art = this.renderArt();
    if (!art) return nothing;
    const labelled = this.label !== '';
    return html`<svg
      class="tint-${art.tint}"
      viewBox=${art.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role=${labelled ? 'img' : 'presentation'}
      aria-label=${labelled ? this.label : nothing}
      aria-hidden=${labelled ? nothing : 'true'}
    >${art.body}</svg>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-illustration': MinisIllustration;
  }
}
