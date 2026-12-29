/**
 * Date-only arithmetic for `<minis-datepicker>` and `<minis-date-range>`.
 *
 * A day is an ISO string, `YYYY-MM-DD`, never a `Date`: no time, no time zone,
 * and two days compare with `<` / `>`. Where the calendar needs arithmetic it
 * goes through `Date.UTC`, where every day has 24 hours, so a daylight-saving
 * change can't shift the result. The only read of local time is `today()`.
 */

/** A calendar day, `2027-02-01` */
export type IsoDate = string;
/** A calendar month, `2027-02` */
export type IsoMonth = string;
/** From–to, both ends included */
export type DateInterval = readonly [from: IsoDate, to: IsoDate];

const DAY_MS = 86_400_000;
const ISO_DATE = /^([1-9]\d{3})-(\d{2})-(\d{2})$/;

const pad = (n: number, length = 2) => String(n).padStart(length, '0');

const toUtc = (iso: IsoDate): Date => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

const fromUtc = (date: Date): IsoDate =>
  `${pad(date.getUTCFullYear(), 4)}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;

/** ISO day from its parts, or `null` when there is no such day (31. 2.). Months are 1–12. */
export function isoDate(year: number, month: number, day: number): IsoDate | null {
  const iso = `${pad(year, 4)}-${pad(month)}-${pad(day)}`;
  return isIsoDate(iso) ? iso : null;
}

/** True for a real day written as `YYYY-MM-DD` */
export function isIsoDate(text: string): boolean {
  const match = ISO_DATE.exec(text);
  if (!match) return false;
  const [, y, m, d] = match.map(Number);
  return m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** The user's current calendar day (local time zone) */
export function today(now = new Date()): IsoDate {
  return `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function addDays(iso: IsoDate, days: number): IsoDate {
  return fromUtc(new Date(toUtc(iso).getTime() + days * DAY_MS));
}

/** Same day `months` later; the last day of the month when it doesn't exist there (31. 1. + 1 = 28. 2.) */
export function addMonths(iso: IsoDate, months: number): IsoDate {
  const [y, m, d] = iso.split('-').map(Number);
  const index = y * 12 + (m - 1) + months;
  const year = Math.floor(index / 12);
  const month = index - year * 12 + 1;
  return `${pad(year, 4)}-${pad(month)}-${pad(Math.min(d, daysInMonth(year, month)))}`;
}

/** Whole days from `a` to `b` */
export function daysBetween(a: IsoDate, b: IsoDate): number {
  return Math.round((toUtc(b).getTime() - toUtc(a).getTime()) / DAY_MS);
}

/** 0 = Monday … 6 = Sunday */
export function weekday(iso: IsoDate): number {
  return (toUtc(iso).getUTCDay() + 6) % 7;
}

export const monthOf = (iso: IsoDate): IsoMonth => iso.slice(0, 7);

/** Six weeks, Monday first; `null` outside the month. Always six, so the calendar keeps its height. */
export function monthGrid(month: IsoMonth): (IsoDate | null)[][] {
  const first = `${month}-01`;
  const [y, m] = month.split('-').map(Number);
  const offset = weekday(first);
  const count = daysInMonth(y, m);
  return Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, column) => {
      const day = week * 7 + column - offset + 1;
      return day >= 1 && day <= count ? `${month}-${pad(day)}` : null;
    }));
}

/** Nearest day inside `min`–`max` */
export function clamp(iso: IsoDate, min?: IsoDate | null, max?: IsoDate | null): IsoDate {
  if (min && iso < min) return min;
  if (max && iso > max) return max;
  return iso;
}

/** What people read: `1. 2. 2027` (production `j. n. Y`) */
export function formatDate(iso: IsoDate): string {
  if (!isIsoDate(iso)) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${d}. ${m}. ${y}`;
}

/**
 * What people type: `1. 2. 2027`, `1.2.2027`, `01/02/2027`, `1 2 2027`, or an
 * ISO day. Day first. The year needs four digits: guessing the century of
 * `1. 2. 27` goes wrong on birthdays.
 */
export function parseDate(text: string): IsoDate | null {
  const trimmed = text.trim();
  if (isIsoDate(trimmed)) return trimmed;
  const match = /^(\d{1,2})(?:\s*[./-]\s*|\s+)(\d{1,2})(?:\s*[./-]\s*|\s+)(\d{4})\.?$/.exec(trimmed);
  return match ? isoDate(Number(match[3]), Number(match[2]), Number(match[1])) : null;
}

/** A limit from an attribute: an ISO day or `today`; anything else means no limit. */
export function resolveLimit(limit: string | null | undefined): IsoDate | null {
  if (!limit) return null;
  if (limit === 'today') return today();
  return isIsoDate(limit) ? limit : null;
}

/** `2027-02-01 2027-02-05/2027-02-09` → intervals. Spaces or commas between; broken items are skipped. */
export function parseIntervals(text: string | null | undefined): DateInterval[] {
  return (text ?? '').split(/[\s,]+/).flatMap(item => {
    const [from, to = from] = item.split('/');
    return isIsoDate(from) && isIsoDate(to) && from <= to ? [[from, to] as const] : [];
  });
}

export const inIntervals = (iso: IsoDate, intervals: readonly DateInterval[]): boolean =>
  intervals.some(([from, to]) => iso >= from && iso <= to);

/** What can be picked, as the calendar and the fields get it from attributes */
export interface DayRules {
  min?: IsoDate | null;
  max?: IsoDate | null;
  disabledDates?: string;
  onlyDates?: string;
  isDateDisabled?: (date: IsoDate) => boolean;
}

/** Why a day can't be picked, or `null` when it can */
export function dayProblem(iso: IsoDate, rules: DayRules): 'early' | 'late' | 'unavailable' | null {
  if (rules.min && iso < rules.min) return 'early';
  if (rules.max && iso > rules.max) return 'late';
  if (rules.disabledDates && inIntervals(iso, parseIntervals(rules.disabledDates))) return 'unavailable';
  if (rules.onlyDates !== undefined && !inIntervals(iso, parseIntervals(rules.onlyDates))) return 'unavailable';
  return rules.isDateDisabled?.(iso) ? 'unavailable' : null;
}

/** Names from `Intl`, always computed in UTC so they belong to the same day. */
export function formatWith(iso: IsoDate, locale: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(toUtc(iso));
}
