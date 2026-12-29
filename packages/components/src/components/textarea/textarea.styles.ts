import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-textarea>` = shared field skin + the production `textarea` rules
 * (slevomat app/stylus/_base.styl:375-404): min-height 40 / 32 px, padding 8 px,
 * line-height 22 px from 1008 px, `resize: vertical`.
 * The character counter comes with the shared field anatomy (`fieldStyles`).
 */
export const textareaStyles = [
  fieldStyles,
  css`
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
  `,
];
