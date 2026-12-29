import { css } from 'lit';
import { affixStyles, visuallyHidden } from '../field/affix.styles.js';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-search>` = shared field skin (as `<minis-input>`) + the search
 * chrome production spreads over three fields:
 * - leading magnifier, link colour (filters `.autocomplete--filters::before`)
 * - clear button, secondary grey (`.autocomplete__clear`, icon `\e209`)
 * - optional submit on the right with the magnifier, blue with a white icon
 *   while the field has focus (error page `.search__form--active`)
 * - no native search decorations (`input[type=search]` reset)
 *
 * Buttons are as wide as the field is high (production 40 × 40 / 35 × 32).
 *
 * No tokens of its own: geometry comes from --input-*, colours from the
 * semantic --color-* tokens — the same ones the Figma `search` set binds.
 */
export const searchStyles = [
  fieldStyles,
  affixStyles,
  css`
    :host {
      width: 100%;
    }

    /* Label: visually hidden unless label-visible — still the accessible name. */
    :host(:not([label-visible])) .label {
      ${visuallyHidden}
    }

    /* ---- Native search reset (production input[type=search]) ------------ */

    .control {
      appearance: none;
      -webkit-appearance: none;
      /* inset + 16px magnifier + 8px gap = 32px, production padding-left */
      padding-left: calc(var(--input-padding-x) + 16px + var(--linear-sp-linear-2));
    }

    .control::-webkit-search-decoration,
    .control::-webkit-search-cancel-button,
    .control::-webkit-search-results-button,
    .control::-webkit-search-results-decoration {
      appearance: none;
      -webkit-appearance: none;
      display: none;
    }

    /* With submit the magnifier sits in the button; text starts like any field. */
    :host([has-submit]) .control {
      padding-left: var(--input-padding-x);
    }

    /* Room for the clear and / or submit button on the right. */
    :host([has-value]) .control,
    :host([has-submit]) .control {
      padding-right: var(--_h);
    }

    :host([has-value][has-submit]) .control {
      padding-right: calc(var(--_h) * 2);
    }

    :host([loading]:not([has-submit])) .control {
      padding-right: calc(var(--input-padding-x) * 2 + 24px);
    }

    :host([loading][has-submit]) .loader {
      right: calc(var(--_h) + var(--input-padding-x));
    }

    /* ---- Buttons -------------------------------------------------------- */

    :host([has-submit]) .clear {
      right: calc(var(--_h) + 1px);
    }

    .submit {
      right: 1px;
      border-radius: 0 calc(var(--input-border-radius) - 1px) calc(var(--input-border-radius) - 1px) 0;
      color: var(--color-text-accent-link);
      transition: background-color 0.1s ease, color 0.1s ease;
    }

    /* Production .search__form--active: focus in the field → blue submit, white icon. */
    .control:focus ~ .submit,
    .submit:active {
      background-color: var(--color-interaction-primary-surface);
      color: var(--color-interaction-primary-accent);
    }

    .submit:disabled {
      cursor: default;
      opacity: var(--input-disabled-opacity);
    }

    /* ---- Results slot ------------------------------------------------------- */

    .results {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      z-index: 1;
    }
  `,
];
