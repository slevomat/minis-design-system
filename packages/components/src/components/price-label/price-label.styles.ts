import { css } from 'lit';

export const priceLabelStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  .label {
    display: inline-flex;
    align-items: stretch;
    font-family: var(--typography-font-family-sans);
    font-size: var(--typography-size-sm);
    line-height: var(--typography-line-height-138);
    white-space: nowrap;
  }

  .price,
  .stay {
    display: inline-flex;
    align-items: center;
    padding: var(--price-label-padding-y) var(--price-label-padding-x);
  }

  :host([size="sm"]) .price,
  :host([size="sm"]) .stay {
    padding-block: var(--price-label-sm-padding-y);
  }

  .price {
    gap: var(--price-label-gap);
    background: var(--price-label-surface);
    color: var(--price-label-text);
    border-radius: var(--price-label-border-radius);
  }

  /* Figma text style Heading/sm, kept at 16px: the label sits inside a
     card, so it must not follow the viewport-responsive heading scale. */
  .current {
    font-size: var(--typography-size-md);
    font-weight: var(--typography-weight-semibold);
    /* Re-declared so the % resolves against 16px, not the inherited 14px. */
    line-height: var(--typography-line-height-138);
    letter-spacing: var(--typography-spacing-n2);
  }

  ::slotted([slot="stay"]),
  ::slotted([slot="stay-short"]) {
    display: inline-flex;
    align-items: center;
    gap: var(--price-label-stay-gap);
  }

  .original {
    font-weight: var(--typography-weight-regular);
  }

  ::slotted([slot="original"]) {
    text-decoration: line-through;
  }

  /* The outline is an inset shadow, so both segments keep the same height. */
  .stay {
    --minis-icon-size: var(--price-label-icon-size);
    gap: var(--price-label-stay-gap);
    background: var(--price-label-stay-surface);
    box-shadow: inset 0 0 0 1px var(--price-label-stay-border);
    color: var(--price-label-stay-text);
    font-weight: var(--typography-weight-semibold);
    border-radius: 0 var(--price-label-border-radius) var(--price-label-border-radius) 0;
  }

  .label--split .price {
    border-radius: var(--price-label-border-radius) 0 0 var(--price-label-border-radius);
  }

  [hidden] {
    display: none !important;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }
`;
