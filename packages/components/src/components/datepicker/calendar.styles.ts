import { css } from 'lit';

/**
 * `<minis-calendar>`: production's TheDatepicker look
 * (slevomat `components/_the-datepicker.styl`) on general Mini*S tokens.
 * No tokens of its own. Differences: docs/ai-prompts/components/datepicker.md.
 */
export const calendarStyles = css`
  :host {
    --_day: var(--pixel-px-40); /* production 38px, not on the pixel scale */

    display: block;
    box-sizing: border-box;
    width: calc(var(--_day) * 7);
    font-family: var(--typography-font-family-sans);
    font-size: var(--typography-size-md);
    line-height: var(--typography-line-height-150);
    color: var(--color-text-primary);
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- Header: previous, month and year, next ---------------------------- */

  .header {
    display: flex;
    align-items: center;
    gap: var(--linear-sp-linear-1);
    min-height: var(--pixel-px-40);
  }

  .title {
    flex: 1 1 auto;
    margin: 0;
    font: inherit;
    font-weight: var(--typography-weight-bold);
    text-align: center;
  }

  .selects {
    display: flex;
    flex: 1 1 auto;
    gap: var(--linear-sp-linear-1);
    min-width: 0;
  }

  .selects minis-select {
    flex: 1 1 0;
    width: auto;
    min-width: 0;
  }

  .go {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--pixel-px-32);
    height: var(--pixel-px-32);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--border-radius-full);
    background: var(--color-surface-faded);
    color: var(--color-text-accent-link);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .go[aria-disabled='true'] {
    color: var(--color-border);
    cursor: default;
  }

  /* ---- Days -------------------------------------------------------------- */

  table {
    width: 100%;
    margin: 0;
    border-collapse: collapse;
    table-layout: fixed;
  }

  th {
    height: var(--pixel-px-40);
    padding: 0;
    font-size: var(--typography-size-xs);
    font-weight: var(--typography-weight-regular);
    text-transform: uppercase;
    color: var(--color-text-secondary);
  }

  td {
    height: var(--_day);
    padding: 0;
  }

  .weekend {
    font-weight: var(--typography-weight-bold);
  }

  .day {
    position: relative;
    box-sizing: border-box;
    display: block;
    width: 100%;
    height: var(--_day);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--border-radius-full);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: center;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .today .day {
    box-shadow: inset 0 0 0 1px var(--color-border);
    font-weight: var(--typography-weight-bold);
  }

  /* Unavailable: struck through diagonally, as in production */
  .unavailable .day {
    color: var(--color-border);
    cursor: default;
  }

  .unavailable .day::before {
    content: '';
    position: absolute;
    top: 50%;
    right: var(--linear-sp-linear-2);
    left: var(--linear-sp-linear-2);
    height: var(--pixel-px-2);
    margin-top: -1px;
    background: var(--color-border);
    transform: rotate(-35deg);
  }

  @media (hover: hover) {
    .go:hover:not([aria-disabled='true']),
    td:not(.unavailable, .selected) .day:hover {
      background: var(--color-interaction-tertiary-hover-surface);
    }
  }

  /* Range that would be picked by the day under the pointer or focus */
  .preview .day {
    border-radius: 0;
    background: var(--color-interaction-tertiary-hover-surface);
  }

  .selected .day {
    background: var(--color-interaction-primary-surface);
    box-shadow: none;
    color: var(--color-interaction-primary-accent);
    font-weight: var(--typography-weight-bold);
  }

  .selected.unavailable .day::before {
    background: currentColor;
  }

  .start.unavailable .day::before,
  .end.unavailable .day::before {
    content: none;
  }

  /* A range is one band: square inside, round at both ends */
  .range .day {
    border-radius: 0;
  }

  .range.start .day,
  .preview.first .day {
    border-top-left-radius: var(--border-radius-full);
    border-bottom-left-radius: var(--border-radius-full);
  }

  .range.end .day,
  .preview.last .day {
    border-top-right-radius: var(--border-radius-full);
    border-bottom-right-radius: var(--border-radius-full);
  }

  .day:focus-visible,
  .go:focus-visible {
    z-index: 1;
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
`;
