import { css } from 'lit';

/*
 * Production reference: app/stylus/_base.styl — `input[type='radio']` 16 × 16,
 * margin-right 6px, accent-color blue-45 / blue-65, forced `color-scheme: light`
 * (so the radio face stays white in dark mode); `label` 16px, 14px from 1008px.
 * `variant="list"` follows `.settings-form__radios` in app/stylus/user.styl.
 */

export const radioStyles = css`
  :host {
    display: inline-flex;
    align-items: flex-start;
    gap: var(--pixel-px-6, 6px);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    font-family: var(--typography-font-family-sans);
    font-size: var(--typography-size-md);
    line-height: var(--typography-line-height-150, 150%);
    color: var(--radio-label, var(--color-text-primary));
    outline: none;
  }

  /* Labels drop to 14px on desktop, like production's label.
     1008px = --breakpoint-lg (custom properties can't be used in @media). */
  @media (min-width: 1008px) {
    :host {
      font-size: var(--typography-size-sm);
    }
  }

  :host([disabled]),
  :host([group-disabled]) {
    cursor: not-allowed;
    opacity: var(--input-disabled-opacity);
  }

  .circle {
    box-sizing: border-box;
    position: relative;
    flex: 0 0 16px;
    width: 16px;
    height: 16px;
    /* centre the 16px circle on the first line box */
    margin-top: calc((1lh - 16px) / 2);
    border-radius: var(--border-radius-full);
    border: 1px solid var(--radio-border, #6b6b70);
    background: var(--radio-surface, #ffffff);
    transition: border-color 120ms ease;
  }

  .dot {
    position: absolute;
    inset: 2px;
    border-radius: var(--border-radius-full);
    background: var(--radio-accent, #006eb9);
    transform: scale(0);
    transition: transform 120ms ease;
  }

  :host(:hover:not([disabled]):not([group-disabled])) .circle {
    border-color: var(--radio-border-hover, #505157);
  }

  /* native look: thin accent ring, 2px white gap, 10px dot */
  :host([checked]) .circle {
    border-color: var(--radio-accent, #006eb9);
  }

  :host([checked]) .dot {
    transform: scale(1);
  }

  :host([checked]:hover:not([disabled]):not([group-disabled])) .circle {
    border-color: var(--radio-accent-hover, #005685);
  }

  :host([checked]:hover:not([disabled]):not([group-disabled])) .dot {
    background: var(--radio-accent-hover, #005685);
  }

  :host(:focus-visible) .circle {
    outline: 2px solid var(--color-border-focus, #00b2e5);
    outline-offset: 2px;
  }

  .label {
    user-select: none;
  }

  /* ── variant="list" row (set by the group) ── */
  :host([list-item]) {
    display: flex;
    align-items: center;
    gap: var(--linear-sp-linear-4, 16px);
    padding: var(--linear-sp-linear-3, 12px);
    font-size: var(--typography-size-md);
  }

  :host([list-divider]) {
    border-top: 1px solid var(--radio-list-separator, rgba(0, 0, 0, 0.05));
  }

  :host([list-item]) .circle {
    margin-top: 0;
  }

  :host([list-item][checked]) .label {
    font-weight: var(--typography-weight-bold);
  }
`;

export const radioGroupStyles = css`
  :host {
    display: block;
    font-family: var(--typography-font-family-sans);
    color: var(--radio-label, var(--color-text-primary));
  }

  .group-label {
    display: block;
    margin-bottom: var(--linear-sp-linear-2, 8px);
    font-size: var(--input-font-size); /* 16px, 14px from 1008px, like the field labels */
    line-height: var(--typography-line-height-150, 150%);
    font-weight: var(--typography-weight-bold);
  }

  .options {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--linear-sp-linear-2, 8px);
  }

  :host([orientation='horizontal']) .options {
    flex-direction: row;
    flex-wrap: wrap;
    /* production: label margin-right 12px between inline options */
    gap: var(--linear-sp-linear-2, 8px) var(--linear-sp-linear-3, 12px);
  }

  /* ── variant="list": production .settings-form__radios ── */
  :host([variant='list']) .options {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    border: 1px solid var(--radio-list-border, #e3e4e6);
    border-radius: var(--border-radius-md);
    background: var(--radio-list-surface, #ffffff);
    overflow: hidden;
  }

`;
