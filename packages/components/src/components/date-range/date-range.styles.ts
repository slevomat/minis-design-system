import { css } from 'lit';
import { dateFieldStyles } from '../datepicker/date-field.styles.js';

/** Two date fields with a dash, slevomat `_filters.styl` `.filter-terms__dates` */
export const dateRangeStyles = [
  dateFieldStyles,
  css`
    /* Two default fields and the dash; set a width on the host to stretch them. */
    :host {
      width: auto;
    }

    .range {
      display: flex;
      align-items: flex-end;
      gap: var(--linear-sp-linear-2);
    }

    .side {
      flex: 1 1 auto;
      min-width: 0;
      width: var(--input-width);
    }

    .dash {
      flex: none;
      height: var(--_h);
      line-height: var(--_h);
    }
  `,
];
