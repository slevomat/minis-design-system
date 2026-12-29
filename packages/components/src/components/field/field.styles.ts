import { css } from 'lit';

/**
 * Shared field anatomy + text-field skin.
 *
 * Every text-like Mini*S control (<minis-input> now; textarea, select,
 * stepper, password… later) adds these styles and renders through
 * `MinisFormField.renderField()`. The control element itself carries the
 * class `control`.
 *
 * Production source: slevomat app/stylus/_base.styl:259-507 (label, base skin,
 * states, .inline-error-message, ::placeholder). Every value is a Mini*S token;
 * see docs/ai-prompts/components/input.md → "Differences from production".
 */
export const fieldStyles = css`
  :host {
    display: inline-flex;
    flex-direction: column;
    vertical-align: top;
    box-sizing: border-box;
    width: var(--input-width, 220px);
    max-width: 100%;
    font-family: var(--typography-font-family-sans);
    color: var(--input-value);
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- Label ------------------------------------------------------------ */

  .label {
    display: block;
    margin: 0 0 var(--input-label-gap, 6px);
    font-size: var(--input-font-size); /* 16px, 14px from 1008px, in both sizes (production label) */
    line-height: var(--typography-line-height-150);
    font-weight: var(--typography-weight-bold);
    color: var(--input-label);
    cursor: pointer;
  }

  /* ---- Control (text-field skin) ---------------------------------------- */

  .control {
    box-sizing: border-box;
    display: block;
    width: 100%;
    min-width: 0;
    height: var(--input-height);
    margin: 0;
    padding: 0 var(--input-padding-x);
    border: 1px solid var(--input-border);
    border-radius: var(--input-border-radius);
    background-color: var(--input-surface);
    color: var(--input-value);
    color-scheme: var(--input-color-scheme, light);
    font: inherit;
    font-size: var(--input-font-size);
    outline: 0;
    transition: border-color 0.1s ease;
  }

  :host([size='lg']) .control {
    height: var(--input-lg-height);
    font-size: var(--typography-size-md);
  }

  .control::placeholder {
    color: var(--input-placeholder);
    font-weight: var(--typography-weight-regular);
    font-style: italic;            /* production global ::placeholder — flagged for the redesign */
    font-size: 0.92em;
    letter-spacing: var(--typography-spacing-n1);
    opacity: 1;
  }

  /* Hover — only on devices that can hover (production +hover() mixin) */
  @media (hover: hover) {
    .control:hover:not(:disabled):not([readonly]):not(:focus) {
      border-color: var(--input-field-border-hover);
    }
  }

  /* Invalid — :user-invalid-like (host [invalid] is set by MinisFormField) */
  :host([invalid]) .control:not(:focus),
  :host([invalid]) .control:hover:not(:disabled):not([readonly]):not(:focus) {
    border-color: var(--input-border-invalid);
    box-shadow: 0 0 4px var(--color-border-invalid-glow);
  }

  /* Focus — blue border + glow; wins over hover (production lets hover win, see
     the AI doc) and over native invalid like production, but an explicit error
     message keeps it red (production .with-inline-error). */
  .control:focus {
    border-color: var(--input-border-focus);
    box-shadow: 0 0 4px var(--color-border-focus-glow);
  }

  :host([has-error]) .control:focus {
    border-color: var(--input-border-invalid);
    box-shadow: 0 0 4px var(--color-border-invalid-glow);
  }

  /* Disabled + readonly */
  .control:disabled,
  .control[readonly] {
    opacity: var(--input-disabled-opacity);
    cursor: default;
  }

  /* Loading — production .s-loading: three-dot loader at 96% */
  .control-wrap {
    position: relative;
    display: block;
  }

  :host([loading]) .control {
    padding-right: calc(var(--input-padding-x) * 2 + 24px);
  }

  .loader {
    position: absolute;
    top: 50%;
    right: var(--input-padding-x);
    display: none;
    gap: var(--pixel-px-3);
    transform: translateY(-50%);
    pointer-events: none;
  }

  :host([loading]) .loader {
    display: inline-flex;
  }

  .loader span {
    width: 6px;
    height: 6px;
    border-radius: var(--border-radius-full);
    background: var(--input-border-focus);
    opacity: 0;
    animation: minis-field-dot 1s infinite;
  }

  .loader span:nth-child(2) { animation-delay: 0.1s; }
  .loader span:nth-child(3) { animation-delay: 0.2s; }

  @keyframes minis-field-dot {
    0%, 100% { opacity: 0; }
    50% { opacity: 1; }
  }

  @media (prefers-reduced-motion: reduce) {
    .loader span {
      animation: none;
      opacity: 1;
    }
  }

  /* ---- Description row: help text + character counter ------------------- */

  .meta {
    display: flex;
    align-items: flex-start;
    gap: var(--input-counter-gap);
    margin: var(--input-gap, 4px) 0 0;
    font-size: var(--typography-size-xs);
    line-height: var(--typography-line-height-150);
  }

  .description {
    display: block;
    flex: 1 1 auto;
    min-width: 0;
    color: var(--input-description-text);
  }

  /* Production .max-length-indicator, as plain text in the anatomy's counter area */
  .counter {
    flex: none;
    margin-left: auto;
    font-variant-numeric: tabular-nums;
    color: var(--input-counter-text);
    white-space: nowrap;
  }

  .counter[data-over] {
    color: var(--color-text-accent-danger);
    font-weight: var(--typography-weight-medium);
  }

  /* ---- Inline error message (production .inline-error-message) ---------- */

  .error-message {
    display: block;
    margin: var(--input-gap, 4px) 0 0;
    padding: var(--input-error-message-padding-y) var(--input-error-message-padding-x);
    border-radius: var(--input-border-radius);
    background-color: var(--input-error-message-surface);
    color: var(--input-error-message-text);
    font-size: var(--typography-size-sm);
    line-height: var(--typography-line-height-130);
  }

  [hidden] {
    display: none !important;
  }
`;
