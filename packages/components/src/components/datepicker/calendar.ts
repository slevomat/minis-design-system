import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { live } from 'lit/directives/live.js';
import '@minis/icons';
import type { MinisSelect } from '../select/select.js';
import '../select/select.js';
import {
  addDays, addMonths, clamp, dayProblem, formatWith, isIsoDate, monthGrid, monthOf, resolveLimit,
  today, weekday, type IsoDate, type IsoMonth,
} from './date.js';
import { calendarStyles } from './calendar.styles.js';
import { datepickerLabels, type DatepickerLabels } from './labels.js';

/** How far the year select reaches when there is no `min` / `max` */
const YEARS_BACK = 130; // production birthday mode: "-130 years"
const YEARS_AHEAD = 20;

export interface DaySelectDetail {
  /** The picked day, `2027-02-01` */
  value: IsoDate;
}

/**
 * Mini*S Calendar
 *
 * One month of days: the part `<minis-datepicker>` and `<minis-date-range>`
 * share. It shows what it is given and reports the picked day; it holds no
 * form value. In a form use one of the two fields.
 *
 * With `start` / `end` it draws a range. `picking` says which end the next
 * click sets, so the range under the pointer can be previewed.
 *
 * Keyboard (ARIA date picker dialog pattern): arrows move by day and week,
 * Home / End to the ends of the week, Page Up / Down by month, with Shift by
 * year, Enter or Space picks. Unavailable days can be reached, not picked.
 *
 * @csspart header - Previous, month and year, next
 * @csspart grid - The table of days
 * @fires day-select - A day was picked; `detail.value`
 *
 * @example
 * ```html
 * <minis-calendar value="2027-02-01" min="today"></minis-calendar>
 * ```
 */
@customElement('minis-calendar')
export class MinisCalendar extends LitElement {
  static styles = calendarStyles;

  /** The picked day. Leave empty when `start` / `end` are used. */
  @property({ type: String }) value = '';

  /** Range ends */
  @property({ type: String }) start = '';
  @property({ type: String }) end = '';

  /** Which end of the range the next pick sets; turns on the preview */
  @property({ type: String }) picking?: 'start' | 'end';

  /** First and last day that can be picked: an ISO day or `today` */
  @property({ type: String }) min?: string;
  @property({ type: String }) max?: string;

  /** Days that can't be picked: `2027-02-01 2027-02-05/2027-02-09` */
  @property({ type: String, attribute: 'disabled-dates' }) disabledDates?: string;

  /** When set, only these days can be picked (same format) */
  @property({ type: String, attribute: 'only-dates' }) onlyDates?: string;

  /** Extra rule in JavaScript: return `true` for a day that can't be picked */
  @property({ attribute: false }) isDateDisabled?: (date: IsoDate) => boolean;

  /** Month and year as selects, for dates far away */
  @property({ type: Boolean, attribute: 'year-select' }) yearSelect = false;

  /** Month shown while nothing is picked, `2027-02` */
  @property({ type: String, attribute: 'initial-month' }) initialMonth?: string;

  /** Language of month, day and label texts: `cs` or `sk` */
  @property({ type: String }) locale = 'cs';

  @property({ attribute: false }) labels: Partial<DatepickerLabels> = {};

  @state() private _month: IsoMonth = monthOf(today());

  /** The one day in the tab order */
  @state() private _active: IsoDate = today();

  /** Day under the pointer or focus, for the range preview */
  @state() private _hovered: IsoDate | null = null;

  private get _min() { return resolveLimit(this.min); }
  private get _max() { return resolveLimit(this.max); }

  /** The displayed month, `2027-02` */
  get month(): IsoMonth {
    return this._month;
  }

  protected willUpdate(changed: PropertyValues) {
    if (!this.hasUpdated) {
      this.reset();
      return;
    }
    const picked = (changed.has('value') && this.value)
      || (changed.has('end') && this.picking === 'end' && this.end)
      || (changed.has('start') && this.start)
      || (changed.has('end') && this.end);
    if (picked && isIsoDate(picked)) this._show(picked);
    else if (changed.has('min') || changed.has('max')) this._show(this._active);
  }

  /** Back to the picked day, or to where an empty calendar starts. Call before opening. */
  reset() {
    const ends = this.picking === 'end' ? [this.end, this.start] : [this.start, this.end];
    const picked = [this.value, ...ends].find(isIsoDate);
    const initial = this.initialMonth && isIsoDate(`${this.initialMonth}-01`) ? `${this.initialMonth}-01` : today();
    this._hovered = null;
    this._show(picked ?? clamp(initial, this._min, this._max));
  }

  /** Moves focus to the day in the tab order */
  async focusDay() {
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLButtonElement>('.day[tabindex="0"]')?.focus();
  }

  /** True when `iso` can be picked */
  isAvailable(iso: IsoDate): boolean {
    return !dayProblem(iso, {
      min: this._min,
      max: this._max,
      disabledDates: this.disabledDates,
      onlyDates: this.onlyDates,
      isDateDisabled: this.isDateDisabled,
    });
  }

  /** Keeps Tab inside the calendar; the fields call it while their popup is open. */
  trapTab(e: KeyboardEvent) {
    const stops = Array.from(this.renderRoot.querySelectorAll<HTMLElement>('.go, minis-select, .day[tabindex="0"]'));
    const focused = this.shadowRoot?.activeElement;
    const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
    if (focused !== edge) return;
    e.preventDefault();
    stops[e.shiftKey ? stops.length - 1 : 0].focus();
  }

  private _show(iso: IsoDate) {
    this._active = iso;
    this._month = monthOf(iso);
  }

  /** Shows another month, keeping the day of the month where it can */
  private _goToMonth(month: IsoMonth) {
    const [y, m] = month.split('-').map(Number);
    const [ay, am] = this._active.split('-').map(Number);
    this._show(clamp(addMonths(this._active, (y - ay) * 12 + (m - am)), this._min, this._max));
  }

  private _canGo(months: number): boolean {
    const target = monthOf(addMonths(`${this._month}-01`, months));
    const { _min: min, _max: max } = this;
    return months < 0 ? !min || target >= monthOf(min) : !max || target <= monthOf(max);
  }

  private _step(months: number) {
    if (this._canGo(months)) this._goToMonth(monthOf(addMonths(`${this._month}-01`, months)));
  }

  private _pick(iso: IsoDate) {
    if (!this.isAvailable(iso)) return;
    this._active = iso;
    this.dispatchEvent(new CustomEvent<DaySelectDetail>('day-select', { detail: { value: iso } }));
  }

  private _onKeydown(e: KeyboardEvent) {
    const from = this._active;
    let to: IsoDate;
    switch (e.key) {
      case 'ArrowLeft': to = addDays(from, -1); break;
      case 'ArrowRight': to = addDays(from, 1); break;
      case 'ArrowUp': to = addDays(from, -7); break;
      case 'ArrowDown': to = addDays(from, 7); break;
      case 'Home': to = addDays(from, -weekday(from)); break;
      case 'End': to = addDays(from, 6 - weekday(from)); break;
      case 'PageUp': to = addMonths(from, e.shiftKey ? -12 : -1); break;
      case 'PageDown': to = addMonths(from, e.shiftKey ? 12 : 1); break;
      default: return;
    }
    e.preventDefault();
    e.stopPropagation();
    this._show(clamp(to, this._min, this._max));
    this._hovered = this._active;
    void this.focusDay();
  }

  private _onSelect(e: Event, unit: 'month' | 'year') {
    e.stopPropagation();
    const chosen = (e.currentTarget as MinisSelect).value;
    const [year, month] = this._month.split('-');
    this._goToMonth(unit === 'month' ? `${year}-${chosen}` : `${chosen}-${month}`);
  }

  private _dayName(iso: IsoDate, labels: DatepickerLabels): string {
    const name = formatWith(iso, this.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const notes = [
      iso === this.value && labels.selected,
      iso === this.start && labels.rangeStart,
      iso === this.end && labels.rangeEnd,
    ].filter(Boolean);
    return [name, ...notes].join(', ');
  }

  /** The range a pick on the hovered day would give */
  private get _preview(): readonly [IsoDate, IsoDate] | null {
    const day = this._hovered;
    if (!day || !this.picking || !this.isAvailable(day)) return null;
    if (this.picking === 'end') return this.start && day > this.start ? [this.start, day] : null;
    return this.end && day < this.end ? [day, this.end] : null;
  }

  private _renderDay(iso: IsoDate | null, column: number, labels: DatepickerLabels, now: IsoDate): TemplateResult {
    if (!iso) return html`<td role="gridcell"></td>`;
    const isEnd = iso === this.start || iso === this.end;
    const isRange = !!this.start && !!this.end && this.start < this.end && iso >= this.start && iso <= this.end;
    const isSelected = iso === this.value || isEnd || isRange;
    const preview = this._preview;
    const isPreview = !!preview && iso >= preview[0] && iso <= preview[1];
    const available = this.isAvailable(iso);
    return html`
      <td
        role="gridcell"
        aria-selected=${isSelected ? 'true' : 'false'}
        class=${classMap({
          weekend: column > 4,
          today: iso === now,
          unavailable: !available,
          selected: isSelected,
          range: isRange,
          start: iso === this.start,
          end: iso === this.end,
          preview: isPreview,
          first: isPreview && iso === preview?.[0],
          last: isPreview && iso === preview?.[1],
        })}
      >
        <button
          class="day"
          type="button"
          data-date=${iso}
          tabindex=${iso === this._active ? '0' : '-1'}
          aria-label=${this._dayName(iso, labels)}
          aria-current=${iso === now ? 'date' : nothing}
          aria-disabled=${available ? nothing : 'true'}
          @click=${() => this._pick(iso)}
          @pointerenter=${() => { this._hovered = iso; }}
        >${Number(iso.slice(8))}</button>
      </td>
    `;
  }

  private _renderSelects(labels: DatepickerLabels): TemplateResult {
    const [year, month] = this._month.split('-').map(Number);
    const { _min: min, _max: max } = this;
    const thisYear = Number(today().slice(0, 4));
    const first = Math.min(min ? Number(min.slice(0, 4)) : thisYear - YEARS_BACK, year);
    const last = Math.max(max ? Number(max.slice(0, 4)) : thisYear + YEARS_AHEAD, year);
    const isMonthOut = (m: string) =>
      (!!min && `${year}-${m}` < monthOf(min)) || (!!max && `${year}-${m}` > monthOf(max));
    return html`
      <div class="selects">
        <minis-select
          aria-label=${labels.month}
          .value=${live(String(month).padStart(2, '0'))}
          @input=${(e: Event) => e.stopPropagation()}
          @change=${(e: Event) => this._onSelect(e, 'month')}
        >${Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map(m => html`
          <option value=${m} ?disabled=${isMonthOut(m)}>${formatWith(`2027-${m}-01`, this.locale, { month: 'long' })}</option>
        `)}</minis-select>
        <minis-select
          aria-label=${labels.year}
          .value=${live(String(year))}
          @input=${(e: Event) => e.stopPropagation()}
          @change=${(e: Event) => this._onSelect(e, 'year')}
        >${Array.from({ length: last - first + 1 }, (_, i) => first + i).map(y => html`
          <option value=${y}>${y}</option>
        `)}</minis-select>
      </div>
    `;
  }

  private _renderGo(months: -1 | 1, label: string): TemplateResult {
    return html`
      <button
        class="go"
        type="button"
        aria-label=${label}
        aria-disabled=${this._canGo(months) ? nothing : 'true'}
        @click=${() => this._step(months)}
      >
        <minis-icon name=${months < 0 ? 'arrow-left' : 'arrow-right'} size="12"></minis-icon>
      </button>
    `;
  }

  render() {
    const labels = datepickerLabels(this.locale, this.labels);
    const now = today();
    // "únor 2027"; formatted apart because Intl would inflect the month in some languages.
    const title = `${formatWith(`${this._month}-01`, this.locale, { month: 'long' })} ${this._month.slice(0, 4)}`;
    // 1. 2. 2027 is a Monday
    const weekdays = Array.from({ length: 7 }, (_, i) => addDays('2027-02-01', i));
    return html`
      <div class="header" part="header">
        ${this._renderGo(-1, labels.previousMonth)}
        ${this.yearSelect ? this._renderSelects(labels) : nothing}
        <h2 id="title" class=${this.yearSelect ? 'visually-hidden' : 'title'} aria-live="polite">${title}</h2>
        ${this._renderGo(1, labels.nextMonth)}
      </div>
      <table
        role="grid"
        part="grid"
        aria-labelledby="title"
        @keydown=${this._onKeydown}
        @pointerleave=${() => { this._hovered = null; }}
      >
        <thead>
          <tr>${weekdays.map((d, i) => html`
            <th scope="col" class=${i > 4 ? 'weekend' : ''} abbr=${formatWith(d, this.locale, { weekday: 'long' })}>
              ${formatWith(d, this.locale, { weekday: 'short' })}
            </th>
          `)}</tr>
        </thead>
        <tbody>
          ${monthGrid(this._month).map(week => html`
            <tr>${week.map((iso, column) => this._renderDay(iso, column, labels, now))}</tr>
          `)}
        </tbody>
      </table>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-calendar': MinisCalendar;
  }
  interface HTMLElementEventMap {
    'day-select': CustomEvent<DaySelectDetail>;
  }
}
