import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-password>` = shared field skin + production's show / hide toggle
 * joined to the right edge (`_login.styl:102-139`) and the Caps Lock hint
 * (`.content-message.v-info`).
 *
 * No tokens of its own: --input-* plus general colour and spacing tokens,
 * the same ones the Figma `password` set binds.
 */
export const passwordStyles = [
  fieldStyles,
  css`
    :host {
      --_toggle: var(--linear-sp-linear-12); /* 48px, production 52px */
    }

    .control-wrap {
      display: flex;
    }

    .control {
      flex: 1 1 auto;
      border-radius: var(--input-border-radius) 0 0 var(--input-border-radius);
    }

    /* ---- Toggle ---------------------------------------------------------- */

    .toggle {
      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: var(--_toggle);
      margin: 0;
      padding: 0;
      border: 1px solid var(--input-border);
      border-left: 0;
      border-radius: 0 var(--input-border-radius) var(--input-border-radius) 0;
      background-color: var(--input-surface);
      color: var(--color-text-secondary);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .toggle[aria-pressed='true'] {
      background-color: var(--color-feedback-info-light);
      color: var(--color-text-accent-link);
    }

    @media (hover: hover) {
      .toggle:hover:not(:disabled):not([aria-pressed='true']) {
        color: var(--color-text-primary);
      }
    }

    .toggle:focus-visible {
      outline: 2px solid var(--input-border-focus);
      outline-offset: -2px;
    }

    .toggle:disabled {
      cursor: default;
      opacity: var(--input-disabled-opacity);
    }

    /* Edge draws its own reveal button inside password inputs. */
    .control::-ms-reveal {
      display: none;
    }

    .loader {
      right: calc(var(--_toggle) + var(--input-padding-x));
    }

    /* ---- Caps Lock hint (box metrics of the inline error message) -------- */

    .caps-lock {
      display: block;
      margin: var(--input-gap) 0 0;
      padding: var(--input-error-message-padding-y) var(--input-error-message-padding-x);
      border-radius: var(--input-border-radius);
      background-color: var(--color-feedback-warning-light);
      color: var(--color-text-primary);
      font-size: var(--input-error-message-font-size);
      line-height: var(--input-error-message-line-height);
    }
  `,
];
