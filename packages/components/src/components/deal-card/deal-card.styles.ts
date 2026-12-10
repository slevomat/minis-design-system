import { css } from 'lit';

export const dealCardStyles = css`
  :host {
    display: block;
    /* Density follows the card's own width, not the viewport. */
    container: deal-card / inline-size;
    font-family: var(--typography-font-family-sans);
    color: var(--deal-card-title-text);
  }

  [hidden] {
    display: none !important;
  }

  /* Equal heights in a row: when the parent stretches the host (grid or flex
     row, the default align-items), the card fills it. The link takes the
     spare height, so the feature chips sit on the bottom edge, and the
     carousel's bordered text box grows to the bottom. */
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    box-sizing: border-box;
  }

  .link {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
    color: inherit;
    text-decoration: none;
  }

  a.link:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
    border-radius: var(--deal-card-image-radius);
  }

  /* ── Photo ─────────────────────────────────────────── */

  .media {
    overflow: hidden;
    border-radius: var(--deal-card-image-radius);
    aspect-ratio: 2 / 1;
  }

  ::slotted([slot="image"]) {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .action {
    position: absolute;
    top: var(--deal-card-action-inset);
    right: var(--deal-card-action-inset);
    /* The favourite tag sits on a photo: give its transparent surface a fill. */
    --tag-toggle-surface: var(--color-surface-primary);
  }

  /* ── Texts ─────────────────────────────────────────── */

  .texts {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
    gap: var(--deal-card-texts-gap);
  }

  .title-block {
    display: flex;
    flex-direction: column;
    gap: var(--deal-card-title-gap);
    padding-top: var(--deal-card-title-padding-top);
  }

  /* Figma Heading/md (18 / 133%) at a fixed size: the card sits in a grid,
     so the title must not follow the viewport-responsive heading scale. */
  .title {
    font-size: var(--typography-size-lg);
    font-weight: var(--typography-weight-semibold);
    line-height: var(--typography-line-height-133);
    letter-spacing: var(--typography-spacing-n2);
    color: var(--deal-card-title-text);
  }

  .variants,
  .rating,
  .info {
    --minis-icon-size: var(--deal-card-meta-icon-size);
    font-size: var(--typography-size-sm);
    font-weight: var(--typography-weight-regular);
    line-height: var(--typography-line-height-150);
    color: var(--deal-card-meta-text);
  }

  .variants,
  .rating,
  .distance {
    display: flex;
    align-items: center;
  }

  .rating {
    padding-top: var(--deal-card-rating-padding-top);
  }

  ::slotted([slot="rating"]),
  ::slotted([slot="distance"]) {
    display: inline-flex;
    align-items: center;
    gap: var(--linear-sp-linear-1);
  }

  .labels {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--deal-card-labels-gap);
  }

  .info {
    display: flex;
    flex-direction: column;
    gap: var(--deal-card-info-gap);
  }

  /* One line: the provider stays whole, the location truncates ("Be…"). */
  .info-row {
    display: flex;
    align-items: center;
    column-gap: var(--deal-card-info-row-gap);
    min-width: 0;
  }

  ::slotted([slot="provider"]) {
    flex: none;
    white-space: nowrap;
  }

  ::slotted([slot="location"]) {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ── Feature chips ─────────────────────────────────── */

  .features {
    display: flex;
    gap: var(--deal-card-features-gap);
    padding-block: var(--deal-card-features-padding-y);
    overflow-x: auto;
    scrollbar-width: none;
  }

  .features::-webkit-scrollbar {
    display: none;
  }

  ::slotted([slot="features"]) {
    flex: none;
  }

  /* ── list: the photo spans the card, texts and chips are inset ── */
  :host(:not([usage="carousel"])) .texts,
  :host(:not([usage="carousel"])) .features {
    padding-inline: var(--deal-card-inset);
  }

  /* ── list, narrow: below 400px of card width ───────────
     Hardcoded: custom properties can't be used in @container conditions. */
  @container deal-card (max-width: 399.98px) {
    .title {
      font-size: var(--typography-size-md);
      line-height: var(--typography-line-height-138);
    }

    :host(:not([usage="carousel"])) .media {
      border-radius: var(--border-radius-none);
    }
  }

  /* ── carousel ──────────────────────────────────────── */

  :host([usage="carousel"]) .media {
    border-radius: var(--deal-card-image-radius) var(--deal-card-image-radius) 0 0;
  }

  :host([usage="carousel"]) .texts {
    gap: var(--deal-card-carousel-texts-gap);
    padding: 0 var(--deal-card-inset) var(--deal-card-carousel-padding-bottom);
    background: var(--deal-card-surface);
    /* Inset shadow, not a border: Figma draws the stroke inside, so the
       card keeps its measured height. */
    box-shadow: inset 0 0 0 1px var(--deal-card-carousel-border);
    border-radius: 0 0 var(--deal-card-carousel-radius) var(--deal-card-carousel-radius);
  }

  :host([usage="carousel"]) .title {
    font-size: var(--typography-size-md);
    line-height: var(--typography-line-height-138);
  }

  :host([usage="carousel"]) .variants,
  :host([usage="carousel"]) .distance,
  :host([usage="carousel"]) .features {
    display: none !important;
  }
`;
