import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { MinisDateField, type DateSide } from '../datepicker/date-field.js';
import { addDays, parseDate, resolveLimit, type IsoDate } from '../datepicker/date.js';
import { dateRangeStyles } from './date-range.styles.js';

/**
 * Mini*S Date range
 *
 * From–to: two date fields with their own labels and one shared calendar, as
 * in production's travel filter. Picking the first day moves on to the
 * second; days before the first are then unavailable. Everything else (typing, limits,
 * popover and full-screen view) is the same as in `<minis-datepicker>`.
 *
 * Submits two ISO dates under `start-name` and `end-name`. Either can be
 * empty ("any time").
 *
 * @slot label - Rich label of the whole range
 * @slot description - Rich help text
 * @slot error - Rich error message
 * @csspart label - The `<label>` of the whole range
 * @csspart start-label - The `<label>` of the first field
 * @csspart end-label - The `<label>` of the second field
 * @csspart control - The two native text `<input>`s
 * @csspart open - The calendar buttons
 * @csspart dialog - The popover / full-screen `<dialog>`
 * @csspart description - The help text
 * @csspart error-message - The inline error box
 * @fires input - While typing and on every pick (composed)
 * @fires change - When the range is committed: leaving a field, closing the calendar, or confirming the full-screen view
 *
 * @example
 * ```html
 * <minis-date-range start-name="since" end-name="until" min="today" placeholder="Kdykoliv"></minis-date-range>
 * ```
 */
@customElement('minis-date-range')
export class MinisDateRange extends MinisDateField {
  static styles = dateRangeStyles;

  @property({ type: String, attribute: 'start-label' }) startLabel = 'Nejdříve od';
  @property({ type: String, attribute: 'end-label' }) endLabel = 'Nejpozději do';

  /** Form field names of the two dates */
  @property({ type: String, attribute: 'start-name' }) startName?: string;
  @property({ type: String, attribute: 'end-name' }) endName?: string;

  /** Shortest range in days, both ends counted (production `minDaysControl`) */
  @property({ type: Number, attribute: 'min-days' }) minDays = 1;

  protected readonly sides = ['start', 'end'] as const;

  /** First day, ISO or empty. Kept in `value`, which is the ISO interval `start/end`. */
  @property({ type: String, noAccessor: true })
  get start(): IsoDate | '' {
    return this.value.split('/')[0] ?? '';
  }

  set start(day: IsoDate | '') {
    this._setRange(day, this.end);
  }

  /** Last day, ISO or empty */
  @property({ type: String, noAccessor: true })
  get end(): IsoDate | '' {
    return this.value.split('/')[1] ?? '';
  }

  set end(day: IsoDate | '') {
    this._setRange(this.start, day);
  }

  private _setRange(start: string | null, end: string | null) {
    const from = parseDate(start ?? '') ?? '';
    const to = parseDate(end ?? '') ?? '';
    this.value = from || to ? `${from}/${to}` : '';
  }

  protected dayOf(side: DateSide): IsoDate | '' {
    return side === 'end' ? this.end : this.start;
  }

  protected setDay(side: DateSide, day: IsoDate | '') {
    if (side === 'end') this.end = day;
    else this.start = day;
  }

  protected sideName(side: DateSide): string {
    return side === 'end' ? this.endLabel : this.startLabel;
  }

  /** The last day can't come before the first one plus `min-days` */
  protected limits(side: DateSide) {
    const min = resolveLimit(this.min);
    const max = resolveLimit(this.max);
    if (side !== 'end' || !this.start) return { min, max };
    const earliest = addDays(this.start, Math.max(this.minDays, 1) - 1);
    return { min: min && min > earliest ? min : earliest, max };
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has('value')) this._setRange(this.start, this.end);
    super.willUpdate(changed);
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (changed.has('startName') || changed.has('endName')) this.syncFormValue();
  }

  protected syncFormValue() {
    const data = new FormData();
    if (this.startName) data.set(this.startName, this.start);
    if (this.endName) data.set(this.endName, this.end);
    this.internals.setFormValue(this.startName || this.endName ? data : null, this.value);
  }

  protected pick(day: IsoDate): boolean {
    if (this.picking === 'start') {
      this.start = day;
      if (this.end && this.end < (this.limits('end').min ?? '')) this.end = '';
      this.picking = 'end';
      return false;
    }
    this.end = day;
    if (this.start) return true;
    this.picking = 'start';
    return false;
  }

  protected renderCalendar() {
    const { min, max } = this.limits(this.picking);
    return html`
      <minis-calendar
        .start=${this.start}
        .end=${this.end}
        .picking=${this.picking === 'end' ? 'end' : 'start'}
        .min=${min ?? undefined}
        .max=${max ?? undefined}
        .disabledDates=${this.disabledDates}
        .onlyDates=${this.onlyDates}
        .isDateDisabled=${this.isDateDisabled}
        .yearSelect=${this.yearSelect}
        .initialMonth=${this.initialMonth}
        .locale=${this.locale}
        .labels=${this.labels}
        @day-select=${this.onDaySelect}
      ></minis-calendar>
    `;
  }

  render() {
    const endId = `${this.fieldId}-end`;
    return this.renderDateField(html`
      <span
        class="range"
        role="group"
        aria-labelledby=${this.accessibleLabel ? nothing : `${this.fieldId}-label`}
        aria-label=${ifDefined(this.accessibleLabel)}
      >
        <span class="side">
          <label class="label" part="start-label" for=${this.controlId} ?hidden=${!this.startLabel}>${this.startLabel}</label>
          ${this.renderInput('start', this.controlId)}
        </span>
        <span class="dash" aria-hidden="true">–</span>
        <span class="side">
          <label class="label" part="end-label" for=${endId} ?hidden=${!this.endLabel}>${this.endLabel}</label>
          ${this.renderInput('end', endId)}
        </span>
      </span>
    `);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-date-range': MinisDateRange;
  }
}
