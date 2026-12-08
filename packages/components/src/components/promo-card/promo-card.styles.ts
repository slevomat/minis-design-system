import { css, unsafeCSS } from 'lit';

/* The cog-shaped badge, the same outline production masks with
   (/static/images/branding/branding-banner-clip.svg), viewBox 0 0 1 1. */
const BADGE_SHAPE =
  'M0.40902 0.003457C0.365008 0.011218 0.32625 0.031282 0.295657 0.059492L0.31108 0.146952C0.28399 0.161092 0.258885 0.178168 0.236089 0.197685C0.196372 0.161334 0.134695 0.162373 0.096252 0.200826C0.056734 0.240352 0.056741 0.30443 0.096267 0.343948C0.103713 0.351392 0.112029 0.357429 0.120889 0.362068C0.10779 0.39689 0.099413 0.433769 0.096461 0.471788C0.042764 0.474268 -0.000007 0.518576 0 0.572883C0.000005 0.628778 0.045322 0.674082 0.101214 0.674073C0.11168 0.674073 0.121777 0.672483 0.131273 0.669534C0.146994 0.704176 0.167397 0.735903 0.191521 0.764105C0.155352 0.803828 0.156457 0.865369 0.194846 0.903749C0.234372 0.943267 0.298451 0.943259 0.337969 0.903733C0.345329 0.896372 0.351315 0.888154 0.355933 0.879405C0.390805 0.892532 0.427736 0.900922 0.465818 0.903872C0.468463 0.95741 0.51271 1.000007 0.566906 1C0.622797 0.999995 0.668103 0.954679 0.668098 0.898786C0.668097 0.888413 0.666528 0.878409 0.663626 0.868986C0.691588 0.856286 0.717646 0.840527 0.741491 0.822235L0.813859 0.872906C0.852349 0.857112 0.886913 0.830465 0.912554 0.793847C0.938189 0.757236 0.951409 0.715643 0.953092 0.674063L0.88063 0.623324C0.887477 0.601535 0.892498 0.579038 0.895543 0.556054L0.982659 0.540692C0.998709 0.502307 1.004305 0.459024 0.996543 0.415C0.988782 0.370987 0.968718 0.332228 0.940509 0.301636L0.85331 0.317011C0.842536 0.296388 0.830059 0.276911 0.816101 0.25873L0.866928 0.186141C0.851134 0.147651 0.824487 0.113087 0.787867 0.087446C0.751258 0.061812 0.709666 0.048592 0.668085 0.046908L0.617147 0.119654C0.595437 0.11284 0.573029 0.107841 0.550136 0.1048L0.534712 0.017341C0.507856 0.006112 0.4786 0 0.448373 0C0.435398 0 0.422244 0.001124 0.40902 0.003457Z';

const BADGE_MASK = unsafeCSS(
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><path d="${BADGE_SHAPE}"/></svg>`,
  )}")`,
);

export const promoCardStyles = css`
  :host {
    display: block;
    /* Density follows the card's own width, not the viewport. */
    container: promo-card / inline-size;
    font-family: var(--typography-font-family-sans);
    color: var(--promo-card-title-text);

    --promo-card-badge-surface: var(--color-branding-pink);
    --promo-card-headline-text: var(--color-text-on-branding);
  }

  /* Same surface / text pairs as <minis-page-header>. The dark text on the
     light themes is still the primitive blue-25 (no semantic token yet). */
  :host([theme='brand']) {
    --promo-card-badge-surface: var(--color-branding-brand);
    --promo-card-headline-text: var(--color-blue-25);
  }
  :host([theme='yellow']) {
    --promo-card-badge-surface: var(--color-branding-yellow);
    --promo-card-headline-text: var(--color-blue-25);
  }
  :host([theme='summer']) {
    --promo-card-badge-surface: var(--color-branding-summer);
    --promo-card-headline-text: var(--color-blue-25);
  }
  :host([theme='green']) {
    --promo-card-badge-surface: var(--color-branding-green);
  }
  :host([theme='blue']) {
    --promo-card-badge-surface: var(--color-branding-blue);
  }

  [hidden] {
    display: none !important;
  }

  .card,
  .link {
    display: flex;
    flex-direction: column;
  }

  /* Equal heights in a row: when the parent stretches the host (grid or flex
     row, the default align-items), the card fills it. The spare height goes
     under the description, so the photo and title stay level with the Deal
     Cards next to it. */
  .card {
    height: 100%;
    box-sizing: border-box;
  }

  .link {
    flex: 1 0 auto;
    color: inherit;
    text-decoration: none;
  }

  a.link:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
    border-radius: var(--promo-card-image-radius);
  }

  /* ── Photo + badge ─────────────────────────────────── */

  .media {
    position: relative;
    overflow: hidden;
    border-radius: var(--promo-card-image-radius);
    aspect-ratio: 2 / 1;
    /* The headline scales with the photo's width. */
    container-type: inline-size;
  }

  ::slotted([slot="image"]) {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Geometry from production (.campaign__overlay-wrapper); Figma matches it
     within a few px. */
  .badge {
    position: absolute;
    left: -10%;
    bottom: -40%;
    width: 66%;
    aspect-ratio: 1 / 1;
    background: var(--promo-card-badge-surface);
    -webkit-mask: ${BADGE_MASK} center / cover no-repeat;
    mask: ${BADGE_MASK} center / cover no-repeat;
  }

  .headline {
    position: absolute;
    left: 0;
    bottom: 0;
    max-width: 48%;
    padding: var(--promo-card-headline-padding-y) var(--promo-card-headline-padding-x);
    box-sizing: border-box;
    font-family: var(--typography-font-family-brand);
    font-weight: var(--typography-brand-weight);
    /* Production: clamp(20px, 7.4cqi, 48px) — 31px on a 414px card, 22px on 304px. */
    font-size: clamp(var(--pixel-px-20), 7.4cqi, var(--linear-sp-linear-12));
    line-height: var(--typography-line-height-110);
    letter-spacing: var(--typography-spacing-3);
    text-transform: uppercase;
    text-wrap: balance;
    color: var(--promo-card-headline-text);
  }

  /* ── Texts (= Deal Card list, vol. 3) ──────────────── */

  /* The photo spans the card; the texts are inset at both widths. */
  .texts {
    display: flex;
    flex-direction: column;
    gap: var(--promo-card-texts-gap);
    padding-inline: var(--promo-card-inset);
  }

  .title-block {
    padding-top: var(--promo-card-title-padding-top);
  }

  /* Figma Heading/md at a fixed size, like the Deal Card title. */
  .title {
    font-size: var(--typography-size-lg);
    font-weight: var(--typography-weight-semibold);
    line-height: var(--typography-line-height-133);
    letter-spacing: var(--typography-spacing-n2);
    color: var(--promo-card-title-text);
  }

  /* Figma Caption/sm. */
  .description {
    font-size: var(--typography-size-sm);
    font-weight: var(--typography-weight-regular);
    line-height: var(--typography-line-height-150);
    color: var(--promo-card-description-text);
  }

  /* ── narrow: below 400px of card width ─────────────────
     Hardcoded: custom properties can't be used in @container conditions.
     Same threshold as <minis-deal-card>. */
  @container promo-card (max-width: 399.98px) {
    .title {
      font-size: var(--typography-size-md);
      line-height: var(--typography-line-height-138);
    }

    .media,
    a.link:focus-visible {
      border-radius: var(--border-radius-none);
    }
  }
`;
