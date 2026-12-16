import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-stepper>` = shared field anatomy + production's dynamic counter
 * (slevomat app/stylus/_dynamic-counter.styl).
 *
 * The ± buttons are styled here, not with <minis-button>: the counter needs
 * square inner corners and shared borders (only the outer corners are
 * rounded, the inner edges are drawn once by the field), a 44 px fixed width,
 * a grey "at limit" look that stays clickable, and no hover shadow — none of
 * which <minis-button> offers.
 */
export const stepperStyles = [
  fieldStyles,
  css`
    :host {
      width: auto;
      /* Production: no inset shadow and no focus / error glow on the counter field. */
      --input-shadow: none;
      --input-focus-shadow: none;
      --input-invalid-shadow: none;
    }

    /* Production .dynamic-counter.s-disabled: the whole counter at 50 %. */
    :host([disabled]) {
      opacity: var(--stepper-disabled-opacity);
    }

    /* Label → counter: 4px (production .dynamic-counter__label). */
    :host .label {
      margin-bottom: var(--input-gap, 4px);
    }

    :host .control-wrap {
      display: inline-flex;
      align-items: stretch;
    }

    /* ---- Number field ----------------------------------------------------- */

    :host .control-wrap .control {
      flex: none;
      width: var(--stepper-input-width);
      height: var(--stepper-height);
      border-radius: 0;
      text-align: center;
      appearance: textfield;
      -moz-appearance: textfield;
    }

    :host .control-wrap .control::-webkit-outer-spin-button,
    :host .control-wrap .control::-webkit-inner-spin-button {
      appearance: none;
      -webkit-appearance: none;
      margin: 0;
    }

    :host([input-width='narrow']) .control-wrap .control {
      width: var(--stepper-button-width);
    }

    :host([input-width='wide']) .control-wrap .control {
      width: var(--stepper-input-wide-width);
    }

    /* The whole counter dims instead (above), so the field itself stays opaque. */
    :host([disabled]) .control-wrap .control {
      opacity: 1;
    }

    /* ---- Count text over the field (production .dynamic-counter__input-placeholder) */

    .field-box {
      position: relative;
      display: block;
      flex: none;
    }

    .display {
      box-sizing: border-box;
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 0 var(--input-padding-x);
      border: 1px solid var(--input-border);
      background-color: var(--input-surface);
      color: var(--input-value);
      font-size: var(--input-font-size);
      white-space: nowrap;
      pointer-events: none; /* clicks reach the field underneath, which then shows the number */
    }

    :host([size='lg']) .display {
      font-size: var(--input-lg-font-size);
    }

    @media (hover: hover) {
      :host(:not([disabled])) .field-box:hover .display {
        border-color: var(--input-field-border-hover);
      }
    }

    :host([invalid]) .display {
      border-color: var(--input-border-invalid);
    }

    /* ---- ± buttons -------------------------------------------------------- */

    .button {
      box-sizing: border-box;
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--stepper-button-width);
      height: var(--stepper-height);
      margin: 0;
      padding: 0;
      border: 1px solid var(--stepper-button-border);
      background-color: var(--stepper-button-surface);
      color: var(--stepper-button-accent);
      font: inherit;
      font-size: var(--stepper-button-font-size);
      font-weight: var(--stepper-button-font-weight);
      line-height: 1;
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
      transition: background-color 0.2s ease-out;
    }

    /* Only the outer corners are rounded; the field draws the inner edges. */
    .decrement {
      border-right: 0;
      border-radius: var(--input-border-radius) 0 0 var(--input-border-radius);
    }

    .increment {
      border-left: 0;
      border-radius: 0 var(--input-border-radius) var(--input-border-radius) 0;
    }

    @media (hover: hover) {
      .button:hover:not([aria-disabled='true']) {
        background-color: var(--stepper-button-hover-surface);
      }
    }

    /* Production .dynamic-counter__button-icon: the glyph nudges 1px down on press. */
    .button:active:not([aria-disabled='true']) .glyph {
      position: relative;
      top: 1px;
    }

    /* At a limit — grey, but still clickable (+ at max shows the hint). */
    .button[aria-disabled='true'] {
      background-color: var(--stepper-button-disabled-surface);
      color: var(--stepper-button-disabled-accent);
      cursor: default;
    }

    .button:disabled {
      cursor: default;
    }

    /* ---- Max-reached hint (production tooltip, 2 s) ----------------------- */

    .hint {
      display: block;
      font-size: var(--input-description-font-size);
      line-height: var(--typography-line-height-150);
      color: var(--input-description-text);
    }

    .hint.visible {
      margin-top: var(--input-gap, 4px);
    }

    /* ---- one-line: label beside the counter (production --one-line) ------- */

    :host([layout='one-line']) {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      column-gap: var(--linear-sp-linear-3);
      align-items: start;
      width: 100%;
      max-width: var(--stepper-one-line-max-width);
    }

    /* typo-body-md, regular; margin-top 8px centres one line on the 40px counter. */
    :host([layout='one-line']) .label {
      grid-column: 1;
      grid-row: 1;
      margin: var(--linear-sp-linear-2) 0 0;
      font-size: var(--typography-size-md);
      line-height: var(--typography-line-height-150);
      font-weight: var(--typography-weight-regular);
    }

    :host([layout='one-line']) .control-wrap {
      grid-column: 2;
      grid-row: 1;
    }

    :host([layout='one-line']) .description,
    :host([layout='one-line']) .error-message,
    :host([layout='one-line']) .hint {
      grid-column: 1 / -1;
    }

    :host([layout='one-line']) .control-wrap .control {
      width: var(--stepper-input-one-line-width);
    }
  `,
];
