import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/**
 * Shared by `<minis-datepicker>` and `<minis-date-range>`: the field skin, the
 * calendar button and the popover / full-screen dialog
 * (slevomat `components/_the-datepicker.styl`). No tokens of its own.
 */
export const dateFieldStyles = [
  fieldStyles,
  css`
    :host {
      --_h: var(--input-height);
    }

    :host([size='lg']) {
      --_h: var(--input-lg-height);
    }

    .date-field,
    .field {
      position: relative;
      display: block;
    }

    /* The icon sits inside a square button, so the text may run up to the icon. */
    .control,
    :host([loading]) .control {
      padding-right: calc(var(--_h) - var(--linear-sp-linear-2));
    }

    :host([loading]) .loader {
      right: var(--_h);
    }

    /* Only the field that is wrong turns red; an error message covers all of them.
       Set through the skin's own tokens, so every state rule of fieldStyles follows. */
    .control[data-valid] {
      --input-border-invalid: var(--input-border);
      --color-border-invalid-glow: transparent;
    }

    .control[data-valid]:focus {
      --input-border-invalid: var(--input-border-focus);
      --color-border-invalid-glow: var(--color-border-focus-glow);
    }

    /* The end of the range the calendar is setting looks focused, wherever focus is. */
    .field[data-active] .control {
      --input-border: var(--input-border-focus);
      --input-field-border-hover: var(--input-border-focus);
      --input-border-invalid: var(--input-border-focus);
      --color-border-invalid-glow: var(--color-border-focus-glow);

      box-shadow: 0 0 4px var(--color-border-focus-glow);
    }

    /* ---- Calendar button -------------------------------------------------- */

    .open {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--_h);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--border-radius-md);
      background: transparent;
      color: var(--color-text-accent-link);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .open:disabled {
      opacity: var(--input-disabled-opacity);
      cursor: default;
    }

    .open:focus-visible,
    .close:focus-visible,
    .summary-day:focus-visible,
    .summary-clear:focus-visible {
      outline: 2px solid var(--color-border-focus);
      outline-offset: -2px;
    }

    @media (hover: hover) {
      .open:hover:not(:disabled) {
        color: var(--color-text-accent-link-hover);
      }
    }

    /* ---- Dialog ----------------------------------------------------------- */

    dialog {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      border: 0;
      background: var(--color-surface-primary);
      color: var(--color-text-primary);
      font-size: var(--typography-size-md);
    }

    /* Popover: calendar 280px + padding = 312px (production 300 / 336px) */
    .popover {
      --_arrow: var(--linear-sp-linear-6);

      position: absolute;
      inset: calc(100% + var(--linear-sp-linear-1)) auto auto 0;
      z-index: 99; /* production */
      width: max-content;
      padding: var(--linear-sp-linear-4);
      border-radius: var(--border-radius-md);
      box-shadow: var(--effect-elevation);
      overflow: visible;
    }

    .popover[data-right] {
      right: 0;
      left: auto;
    }

    .popover[data-above] {
      top: auto;
      bottom: calc(100% + var(--linear-sp-linear-1));
    }

    /* Arrow at the field, production's ▲ */
    .popover::before {
      content: '';
      position: absolute;
      top: calc(var(--pixel-px-6) / -2);
      left: var(--_arrow);
      width: var(--pixel-px-6);
      height: var(--pixel-px-6);
      margin-left: calc(var(--pixel-px-6) / -2);
      background: inherit;
      transform: rotate(45deg);
    }

    .popover[data-above]::before {
      top: auto;
      bottom: calc(var(--pixel-px-6) / -2);
    }

    .popover minis-calendar {
      position: relative;
    }

    .full-screen {
      position: fixed;
      inset: 0;
      width: 100%;
      max-width: none;
      height: 100%;
      max-height: none;
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    .full-screen[open] {
      animation: minis-date-slide 0.3s ease;
    }

    .full-screen::backdrop {
      background: transparent;
    }

    @keyframes minis-date-slide {
      from { transform: translateX(100%); }
    }

    @media (prefers-reduced-motion: reduce) {
      .full-screen[open] {
        animation: none;
      }
    }

    .full-screen minis-calendar,
    .dialog-footer {
      margin-right: auto;
      margin-left: auto;
    }

    .dialog-header {
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: var(--linear-sp-linear-2);
      margin-bottom: var(--linear-sp-linear-4);
      padding-left: var(--linear-sp-linear-4);
      background: var(--color-surface-primary);
      box-shadow: var(--effect-elevation);
      font-weight: var(--typography-weight-bold);
    }

    .dialog-header > minis-icon {
      color: var(--color-text-accent-link);
    }

    .dialog-title {
      flex: 1 1 auto;
    }

    .close {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--linear-sp-linear-12);
      height: var(--linear-sp-linear-12);
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--color-text-secondary);
      cursor: pointer;
    }

    .dialog-footer {
      box-sizing: border-box;
      width: calc(var(--pixel-px-40) * 7); /* as wide as the calendar */
      padding: var(--linear-sp-linear-3) 0 var(--linear-sp-linear-6);
    }

    .summary {
      display: flex;
      align-items: center;
      gap: var(--linear-sp-linear-2);
      padding-bottom: var(--linear-sp-linear-3);
      font-size: var(--typography-size-sm);
    }

    .summary-item {
      display: flex;
      flex: 1 1 0;
      align-items: center;
      justify-content: center;
      min-height: var(--pixel-px-40);
      border-bottom: var(--pixel-px-4) solid transparent;
    }

    .summary-item[data-active] {
      border-bottom-color: var(--color-interaction-primary-surface);
    }

    .summary-day,
    .summary-clear {
      margin: 0;
      padding: var(--linear-sp-linear-2);
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
    }

    .summary-day {
      white-space: nowrap;
    }

    .summary-clear {
      padding: var(--linear-sp-linear-1);
    }

    button.summary-day,
    .summary-clear {
      cursor: pointer;
    }

    .summary-item[data-empty] .summary-day,
    .summary-clear,
    .summary-arrow {
      color: var(--color-text-secondary);
    }
  `,
];
