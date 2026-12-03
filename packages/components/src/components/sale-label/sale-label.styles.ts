import { css } from 'lit';

export const saleLabelStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  .label {
    display: inline-flex;
    align-items: stretch;
    font-family: var(--typography-font-family-sans);
    font-size: var(--typography-size-sm);
    font-weight: var(--typography-weight-semibold);
    line-height: var(--typography-line-height-138);
    color: var(--sale-label-text);
    white-space: nowrap;
  }

  .main,
  .detail {
    display: inline-flex;
    align-items: center;
    gap: var(--sale-label-gap);
    padding: var(--sale-label-padding-y) var(--sale-label-padding-x);
  }

  :host([size="sm"]) .main,
  :host([size="sm"]) .detail {
    padding-block: var(--sale-label-sm-padding-y);
  }

  .main {
    background: var(--sale-label-surface);
    border-radius: var(--sale-label-border-radius);
  }

  /* The outline is an inset shadow, so both segments keep the same height
     (Figma draws the stroke inside). */
  .detail {
    --minis-icon-size: var(--sale-label-icon-size);
    background: var(--sale-label-detail-surface);
    box-shadow: inset 0 0 0 1px var(--sale-label-detail-border);
    border-radius: 0 var(--sale-label-border-radius) var(--sale-label-border-radius) 0;
  }

  .label--split .main {
    border-radius: var(--sale-label-border-radius) 0 0 var(--sale-label-border-radius);
  }

  [hidden] {
    display: none;
  }

  ::slotted([slot="detail"]) {
    display: inline-flex;
    align-items: center;
    gap: var(--sale-label-gap);
  }

  ::slotted(minis-icon),
  ::slotted(svg) {
    flex: none;
  }
`;
