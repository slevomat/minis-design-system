import { css } from 'lit';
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
  css`
    :host {
      width: 100%;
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

    /* ---- Leading magnifier ---------------------------------------------- */

    .icon {
      position: absolute;
      top: 50%;
      left: calc(var(--input-padding-x) + 1px); /* + the field border */
      transform: translateY(-50%);
      color: var(--color-text-accent-link);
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
      width: var(--_h);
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
      color: var(--color-text-secondary);
      border-radius: var(--input-border-radius);
    }

    :host([has-submit]) .clear {
      right: calc(var(--_h) + 1px);
    }

    @media (hover: hover) {
      .clear:hover {
        color: var(--color-text-primary);
      }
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
