import { css } from 'lit';
import { fieldStyles } from '../field/field.styles.js';

/** `<minis-input>` = shared field skin + a few `<input type>` specifics (production _base.styl:436-450). */
export const inputStyles = [
  fieldStyles,
  css`
    /* Production: number as textfield, no spin buttons; date without its own chrome. */
    .control[type='number'] {
      appearance: textfield;
      -moz-appearance: textfield;
    }

    .control[type='date'] {
      appearance: none;
      -webkit-appearance: none;
    }

    .control[type='number']::-webkit-outer-spin-button,
    .control[type='number']::-webkit-inner-spin-button,
    .control[type='date']::-webkit-outer-spin-button,
    .control[type='date']::-webkit-inner-spin-button {
      appearance: none;
      -webkit-appearance: none;
      margin: 0;
    }

    /* Native date/time value sits on the same baseline as text fields. */
    .control[type='date']::-webkit-datetime-edit,
    .control[type='time']::-webkit-datetime-edit {
      padding: 0;
    }
  `,
];
