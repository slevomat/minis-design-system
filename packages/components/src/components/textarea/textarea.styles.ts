import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-textarea>` = shared field skin + the production `textarea` rules
 * (slevomat app/stylus/_base.styl:375-404): min-height 40 / 32 px, padding 8 px,
 * line-height 22 px from 1008 px, `resize: vertical`.
 *
 * The host becomes a grid so the character counter sits right-aligned on the
 * description row ("Counter area" in the field anatomy) without changing the
 * shared `renderField()` markup.
 */
export const textareaStyles = [
  fieldStyles,
  css`
    :host {
      display: inline-grid;
      grid-template-columns: minmax(0, 1fr) auto;
      column-gap: var(--textarea-counter-gap);
      align-content: start;
    }

    .label,
    .control-wrap,
    .error-message {
      grid-column: 1 / -1;
    }

    .label { grid-row: 1; }
    .control-wrap { grid-row: 2; }
    .description { grid-row: 3; grid-column: 1; }
    .error-message { grid-row: 4; }

    .control {
      height: auto;
      min-height: var(--textarea-min-height);
      max-height: var(--textarea-max-height);
      padding: var(--textarea-padding-y) var(--input-padding-x);
      line-height: var(--textarea-line-height);
      resize: vertical;
      overflow: auto;
    }

    :host([size='lg']) .control {
      height: auto;
      min-height: var(--textarea-lg-min-height);
      line-height: var(--textarea-lg-line-height);
    }

    /* Autoresize sets the height itself; dragging the handle would fight it. */
    :host([autoresize]) .control {
      resize: none;
    }

    /* Loader sits on the first line, not mid-height, clear of the scrollbar. */
    :host([loading]) .control {
      padding-right: calc(var(--input-padding-x) * 3 + 24px);
    }

    .loader {
      top: calc(var(--textarea-padding-y) + 1px);
      right: calc(var(--input-padding-x) * 3);
      height: var(--textarea-line-height);
      align-items: center;
      transform: none;
    }

    /* ---- Character counter (production .max-length-indicator) ------------ */

    .counter {
      grid-row: 3;
      grid-column: 2;
      justify-self: end;
      margin: var(--input-gap, 4px) 0 0;
      font-size: var(--input-description-font-size);
      line-height: var(--typography-line-height-150);
      font-variant-numeric: tabular-nums;
      color: var(--textarea-counter-text);
      white-space: nowrap;
    }

    .counter[data-over] {
      color: var(--textarea-counter-over-text);
      font-weight: var(--typography-weight-medium);
    }
  `,
];
