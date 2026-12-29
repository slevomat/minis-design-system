import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-select>` = shared field skin + the production select specifics
 * (slevomat _base.styl:310-319, 390-410, 454-461):
 * - no width rule — a select is as wide as its longest option
 * - native OS arrow (no `appearance: none`; owner, 2026-12-16)
 * - disabled options grey-80 / dark grey-60
 */
export const selectStyles = [
  fieldStyles,
  css`
    :host {
      width: auto;
    }

    .control {
      cursor: pointer;
    }

    .control option:disabled {
      color: var(--color-border); /* grey-80 / dark grey-60, as production */
    }

    /* Loading: keep the dots clear of the OS arrow (~16px). */
    :host([loading]) .loader {
      right: calc(var(--input-padding-x) + 16px);
    }

    :host([loading]) .control {
      padding-right: calc(var(--input-padding-x) * 2 + 40px);
    }

    /* Readonly: a native select ignores it; the component blocks changes. */
    .control[readonly] {
      pointer-events: none;
    }
  `,
];
