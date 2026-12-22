import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-search>` = shared field skin (as `<minis-input>`) + the search
 * chrome production spreads over three fields:
 * - leading magnifier, link colour, 12 px in (filters `.autocomplete--filters::before`)
 * - clear button, secondary grey (`.autocomplete__clear`, icon `\e209`)
 * - optional submit on the right with the magnifier, blue with a white icon
 *   while the field has focus (error page `.search__form--active`)
 * - no native search decorations (`input[type=search]` reset)
 *
 * Buttons are as wide as the field is high (production 40 × 40 / 35 × 32).
 */
export const searchStyles = [
  fieldStyles,
  css`
    :host {
      width: var(--search-width);
      --_h: var(--input-height);
    }

    :host([size='lg']) {
      --_h: var(--input-lg-height);
    }

    /* Label: visually hidden unless label-visible — still the accessible name. */
    :host(:not([label-visible])) .label {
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

    /* ---- Native search reset (production input[type=search]) ------------ */

    .control {
      appearance: none;
      -webkit-appearance: none;
      padding-left: var(--search-padding-start);
    }

    .control::-webkit-search-decoration,
    .control::-webkit-search-cancel-button,
    .control::-webkit-search-results-button,
    .control::-webkit-search-results-decoration {
      appearance: none;
      -webkit-appearance: none;
      display: none;
    }

    /* With submit the magnifier sits in the button; text starts 12 px in. */
    :host([has-submit]) .control {
      padding-left: var(--search-padding-start-plain);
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
      right: var(--_h);
    }

    /* ---- Leading magnifier ---------------------------------------------- */

    .icon {
      position: absolute;
      top: 50%;
      left: var(--search-icon-inset);
      transform: translateY(-50%);
      color: var(--search-icon);
      pointer-events: none;
    }

    .control:disabled ~ .icon,
    .control[readonly] ~ .icon {
      opacity: var(--input-disabled-opacity);
    }

    /* ---- Buttons -------------------------------------------------------- */

    .clear,
    .submit {
      position: absolute;
      top: 1px;
      bottom: 1px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: calc(var(--_h) - 2px);
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      font: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .clear {
      right: 1px;
      color: var(--search-clear-icon);
      border-radius: var(--input-border-radius);
    }

    :host([has-submit]) .clear {
      right: var(--_h);
    }

    @media (hover: hover) {
      .clear:hover {
        color: var(--search-clear-icon-hover);
      }
    }

    .submit {
      right: 1px;
      border-radius: 0 calc(var(--input-border-radius) - 1px) calc(var(--input-border-radius) - 1px) 0;
      color: var(--search-icon);
      transition: background-color 0.1s ease, color 0.1s ease;
    }

    /* Production .search__form--active: focus in the field → blue submit, white icon. */
    .control:focus ~ .submit,
    .submit:active {
      background-color: var(--search-submit-active-surface);
      color: var(--search-submit-active-icon);
    }

    .submit:disabled {
      cursor: default;
      opacity: var(--input-disabled-opacity);
    }

    .clear:focus-visible,
    .submit:focus-visible {
      outline: 2px solid var(--input-border-focus);
      outline-offset: -2px;
    }

    /* ---- Results (reserved for <minis-autocomplete>, plan 036 #10b) ----- */

    .results {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      z-index: 1;
    }
  `,
];
