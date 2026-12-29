import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/**
 * `<minis-phone-input>` = shared field skin for the number + a nested
 * `<minis-select>` for the prefix (slevomat cart.styl:1844-1855,
 * `.cart__phone-flex`: 6px gap, prefix as wide as its content).
 */
export const phoneInputStyles = [
  fieldStyles,
  css`
    /* Prefix + gap + number at the default field width; set a width on the host to stretch the number. */
    :host {
      width: auto;
    }

    .phone {
      display: flex;
      gap: var(--pixel-px-6);
    }

    .prefix {
      flex: none;
    }

    .control {
      flex: 1 1 auto;
      width: var(--input-width, 220px);
    }
  `,
];
