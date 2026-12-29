import { css } from 'lit';

/** Out of sight, still read by screen readers. Declarations only, for use inside a rule. */
export const visuallyHidden = css`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;

/**
 * What sits inside a text field, shared by `<minis-search>` and
 * `<minis-autocomplete>`: the leading magnifier (`.icon`, production
 * `.autocomplete--filters::before`) and buttons on the right as wide as the
 * field is high (`.clear`, production `.autocomplete__clear`; `.submit`).
 * Comes after `fieldStyles`; the control keeps room for them itself.
 */
export const affixStyles = css`
  :host {
    --_h: var(--input-height);
  }

  :host([size='lg']) {
    --_h: var(--input-lg-height);
  }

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

  @media (hover: hover) {
    .clear:hover {
      color: var(--color-text-primary);
    }
  }

  .clear:focus-visible,
  .submit:focus-visible {
    outline: 2px solid var(--input-border-focus);
    outline-offset: -2px;
  }
`;
