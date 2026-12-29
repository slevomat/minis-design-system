import { css } from 'lit';
import { affixStyles, visuallyHidden } from '../field/affix.styles.js';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-autocomplete>` = the shared field skin, the magnifier and clear
 * button of `<minis-search>`, and the suggestions panel
 * (slevomat `components/_autocomplete.styl`). No tokens of its own.
 */
export const autocompleteStyles = [
  fieldStyles,
  affixStyles,
  css`
    :host([variant='search']) {
      width: 100%;
    }

    :host([variant='search']:not([label-visible])) .label {
      ${visuallyHidden}
    }

    /* inset + 16px magnifier + 8px gap, as <minis-search> */
    :host([variant='search']) .control {
      padding-left: calc(var(--input-padding-x) + 16px + var(--linear-sp-linear-2));
    }

    .control {
      text-overflow: ellipsis;
    }

    :host([has-text]:not([loading])) .control {
      padding-right: var(--_h);
    }

    /* ---- Panel ------------------------------------------------------------ */

    .panel {
      position: absolute;
      inset: calc(100% + var(--linear-sp-linear-1)) 0 auto;
      z-index: 99;
      box-sizing: border-box;
      overflow: hidden;
      border-radius: var(--border-radius-md);
      background: var(--color-surface-primary);
      box-shadow: var(--effect-elevation);
      color: var(--color-text-primary);
      font-size: var(--typography-size-sm);
      line-height: var(--typography-line-height-157);
    }

    .panel[data-above] {
      top: auto;
      bottom: calc(100% + var(--linear-sp-linear-1));
    }

    /* Production: 280px, 400px from 1008px */
    .scroller {
      max-height: calc(var(--pixel-px-40) * 7);
      overflow-y: auto;
      overscroll-behavior: contain;
      color-scheme: var(--input-color-scheme, light); /* scrollbar */
    }

    @media (min-width: 1008px) { /* --breakpoint-lg */
      .scroller {
        max-height: calc(var(--pixel-px-40) * 10);
      }
    }

    /* ---- Suggestion ------------------------------------------------------- */

    .option {
      display: flex;
      align-items: center;
      gap: var(--linear-sp-linear-2);
      box-sizing: border-box;
      min-height: var(--pixel-px-40); /* production 9 + 22 + 9 */
      padding: var(--linear-sp-linear-2) var(--linear-sp-linear-4);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .option[aria-selected='true'] {
      background: var(--color-interaction-tertiary-hover-surface);
    }

    .option minis-icon {
      flex: none;
      color: var(--color-text-accent-link);
    }

    /* Production .filters__flag: 18px circle */
    .image {
      flex: none;
      box-sizing: border-box;
      width: 18px;
      height: 18px;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-full);
      object-fit: cover;
    }

    .text {
      min-width: 0;
      overflow-wrap: anywhere;
    }

    .match {
      font-weight: var(--typography-weight-bold);
    }

    .option-description {
      display: block;
      color: var(--color-text-secondary);
      font-size: var(--typography-size-xs);
      line-height: var(--typography-line-height-150);
    }

    /* ---- Loading, nothing found, failed ----------------------------------- */

    .note {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--linear-sp-linear-1) var(--linear-sp-linear-2);
      box-sizing: border-box;
      min-height: var(--pixel-px-40);
      padding: var(--linear-sp-linear-2) var(--linear-sp-linear-4);
    }

    .note .loader {
      position: static;
      display: inline-flex;
      margin: 0 auto;
      transform: none;
    }

    .failed {
      color: var(--color-text-accent-danger);
    }

    .status {
      ${visuallyHidden}
    }
  `,
];
