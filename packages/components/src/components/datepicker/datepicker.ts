import { html, type PropertyValues } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MinisDateField, birthdayDefaults, type DateSide } from './date-field.js';
import { dateFieldStyles } from './date-field.styles.js';
import { parseDate, resolveLimit, type IsoDate } from './date.js';

/**
 * Mini*S Datepicker
 *
 * One date: a text field to type into (`1. 2. 2027`) with a calendar, as
 * production's TheDatepicker renders it on the customer pages. Popover from
 * 768px, full-screen dialog below. For from–to use `<minis-date-range>`.
 *
 * `value` and the form value are ISO (`2027-02-01`); while the text is not a
 * date they are empty and the field is invalid.
 *
 * @slot label - Rich label content
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>`
 * @csspart control - The native text `<input>`
 * @csspart open - The calendar button
 * @csspart dialog - The popover / full-screen `<dialog>`
 * @csspart description - The help text
 * @csspart error-message - The inline error box
 * @fires input - While typing and on every pick (composed)
 * @fires change - When a date is committed: leaving the field, a pick, or confirming the full-screen view
 *
 * @example
 * ```html
 * <minis-datepicker label="Datum odjezdu" name="departure" min="today"></minis-datepicker>
 * <minis-datepicker label="Datum narození" name="birthDate" birthday></minis-datepicker>
 * ```
 */
@customElement('minis-datepicker')
export class MinisDatepicker extends MinisDateField {
  static styles = dateFieldStyles;

  /**
   * Birthday mode: month and year selects, no future dates, opens 30 years
   * back. `min`, `max` and `initial-month` still win when set.
   */
  @property({ type: Boolean, reflect: true }) birthday = false;

  protected readonly sides = ['date'] as const;

  /** The value as a UTC-midnight `Date`, like `HTMLInputElement.valueAsDate` */
  get valueAsDate(): Date | null {
    return this.value ? new Date(`${this.value}T00:00:00Z`) : null;
  }

  protected dayOf(): IsoDate | '' {
    return this.value;
  }

  protected setDay(_side: DateSide, day: IsoDate | '') {
    this.value = day;
  }

  protected sideName(): string {
    return '';
  }

  protected limits() {
    const defaults = this.birthday ? birthdayDefaults() : undefined;
    return {
      min: resolveLimit(this.min ?? defaults?.min),
      max: resolveLimit(this.max ?? defaults?.max),
    };
  }

  protected willUpdate(changed: PropertyValues) {
    // `value` is ISO or empty, whatever was set
    if (changed.has('value')) this.value = parseDate(this.value ?? '') ?? '';
    super.willUpdate(changed);
  }

  protected pick(day: IsoDate): boolean {
    this.value = day;
    return true;
  }

  protected renderCalendar() {
    const { min, max } = this.limits();
    return html`
      <minis-calendar
        .value=${this.value}
        .min=${min ?? undefined}
        .max=${max ?? undefined}
        .disabledDates=${this.disabledDates}
        .onlyDates=${this.onlyDates}
        .isDateDisabled=${this.isDateDisabled}
        .yearSelect=${this.yearSelect || this.birthday}
        .initialMonth=${this.initialMonth ?? (this.birthday ? birthdayDefaults().initialMonth : undefined)}
        .locale=${this.locale}
        .labels=${this.labels}
        @day-select=${this.onDaySelect}
      ></minis-calendar>
    `;
  }

  render() {
    return this.renderDateField(this.renderInput('date', this.controlId, this.accessibleLabel));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-datepicker': MinisDatepicker;
  }
}
