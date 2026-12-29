import { afterEach, describe, expect, it } from 'vitest';
import {
  addDays, addMonths, clamp, daysBetween, formatDate, formatWith, isIsoDate, isoDate,
  monthGrid, parseDate, parseIntervals, inIntervals, dayProblem, resolveLimit, today, weekday,
} from './date.js';

declare const process: { env: Record<string, string | undefined> };
const originalZone = process.env.TZ;
afterEach(() => { process.env.TZ = originalZone; });

/** Behind UTC, ahead of UTC, DST at midnight, and the zone our users are in */
const ZONES = ['Europe/Prague', 'UTC', 'America/Los_Angeles', 'Pacific/Kiritimati', 'America/Sao_Paulo', 'Africa/Cairo'];

describe.each(ZONES)('in %s', zone => {
  it('steps through a whole year without skipping or repeating a day', () => {
    process.env.TZ = zone;
    let day = '2027-01-01';
    const seen = new Set<string>();
    for (let i = 0; i < 365; i++) {
      seen.add(day);
      expect(weekday(addDays(day, 1))).toBe((weekday(day) + 1) % 7);
      day = addDays(day, 1);
    }
    expect(seen.size).toBe(365);
    expect(day).toBe('2028-01-01');
  });

  it('crosses the Czech daylight-saving changes', () => {
    process.env.TZ = zone;
    expect(addDays('2027-03-27', 1)).toBe('2027-03-28');
    expect(addDays('2027-03-28', 1)).toBe('2027-03-29');
    expect(addDays('2027-10-31', 1)).toBe('2027-11-01');
    expect(addDays('2027-10-31', -1)).toBe('2027-10-30');
    expect(daysBetween('2027-03-27', '2027-03-29')).toBe(2);
    expect(daysBetween('2027-10-30', '2027-11-01')).toBe(2);
  });

  it('names the same day it was given', () => {
    process.env.TZ = zone;
    expect(formatWith('2027-02-01', 'en', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))
      .toBe('Monday, February 1, 2027');
  });

  it('today is the local calendar day at both ends of it', () => {
    process.env.TZ = zone;
    expect(today(new Date(2026, 11, 31, 0, 30))).toBe('2026-12-31');
    expect(today(new Date(2026, 11, 31, 23, 59, 59))).toBe('2026-12-31');
  });
});

describe('year ends and leap years', () => {
  it('moves over the new year', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2027-01-01', -1)).toBe('2026-12-31');
    expect(addMonths('2026-12-15', 1)).toBe('2027-01-15');
    expect(addMonths('2027-01-15', -1)).toBe('2026-12-15');
  });

  it('keeps to the last day of a shorter month', () => {
    expect(addMonths('2027-01-31', 1)).toBe('2027-02-28');
    expect(addMonths('2028-01-31', 1)).toBe('2028-02-29');
    expect(addMonths('2028-02-29', 12)).toBe('2029-02-28');
    expect(addMonths('2028-02-29', -48)).toBe('2024-02-29');
  });

  it('knows which days exist', () => {
    expect(isIsoDate('2028-02-29')).toBe(true);
    expect(isIsoDate('2027-02-29')).toBe(false);
    expect(isIsoDate('2100-02-29')).toBe(false);
    expect(isIsoDate('2027-13-01')).toBe(false);
    expect(isIsoDate('2027-2-1')).toBe(false);
    expect(isoDate(2027, 4, 31)).toBeNull();
  });
});

describe('monthGrid', () => {
  it('starts on Monday and always has six weeks', () => {
    const feb = monthGrid('2027-02'); // 1. 2. 2027 is a Monday, exactly four weeks
    expect(feb).toHaveLength(6);
    expect(feb[0]).toEqual(['01', '02', '03', '04', '05', '06', '07'].map(d => `2027-02-${d}`));
    expect(feb[4].every(d => d === null)).toBe(true);
    const aug = monthGrid('2027-08'); // 1. 8. 2027 is a Sunday
    expect(aug[0]).toEqual([null, null, null, null, null, null, '2027-08-01']);
    expect(aug[5].slice(0, 2)).toEqual(['2027-08-30', '2027-08-31']);
    expect(aug.flat().filter(Boolean)).toHaveLength(31);
  });
});

describe('typed text', () => {
  it.each([
    ['1. 2. 2027', '2027-02-01'], ['1.2.2027', '2027-02-01'], ['01.02.2027', '2027-02-01'],
    ['1/2/2027', '2027-02-01'], ['1-2-2027', '2027-02-01'], ['1 2 2027', '2027-02-01'],
    [' 31. 12. 2026 ', '2026-12-31'], ['2027-02-01', '2027-02-01'], ['29. 2. 2028', '2028-02-29'],
    ['1.\u00a02.\u00a02027', '2027-02-01'],
  ])('reads %s', (text, iso) => expect(parseDate(text)).toBe(iso));

  it.each(['', '1. 2.', '1. 2. 27', '31. 2. 2027', '29. 2. 2027', '0. 1. 2027', '1. 13. 2027', 'zítra', '1. 2. 20277', '122027'])(
    'rejects "%s"', text => expect(parseDate(text)).toBeNull());

  it('writes what it reads', () => {
    expect(formatDate('2027-02-01')).toBe('1. 2. 2027');
    expect(parseDate(formatDate('2026-12-31'))).toBe('2026-12-31');
    expect(formatDate('nope')).toBe('');
  });
});

describe('limits and intervals', () => {
  it('clamps and resolves', () => {
    expect(clamp('2027-01-01', '2027-02-01', null)).toBe('2027-02-01');
    expect(clamp('2027-03-01', null, '2027-02-01')).toBe('2027-02-01');
    expect(resolveLimit('today')).toBe(today());
    expect(resolveLimit('soon')).toBeNull();
    expect(resolveLimit('')).toBeNull();
  });

  it('parses lists of days and intervals, ends included', () => {
    const list = parseIntervals('2027-02-01, 2027-02-05/2027-02-09 2027-03-02/2027-03-01 x');
    expect(list).toEqual([['2027-02-01', '2027-02-01'], ['2027-02-05', '2027-02-09']]);
    expect(inIntervals('2027-02-05', list)).toBe(true);
    expect(inIntervals('2027-02-09', list)).toBe(true);
    expect(inIntervals('2027-02-10', list)).toBe(false);
  });

  it('says why a day is not available', () => {
    const rules = { min: '2027-02-01', max: '2027-02-28', disabledDates: '2027-02-10/2027-02-12' };
    expect(dayProblem('2027-01-31', rules)).toBe('early');
    expect(dayProblem('2027-02-01', rules)).toBeNull();
    expect(dayProblem('2027-02-11', rules)).toBe('unavailable');
    expect(dayProblem('2027-02-28', rules)).toBeNull();
    expect(dayProblem('2027-03-01', rules)).toBe('late');
    expect(dayProblem('2027-02-02', { onlyDates: '2027-02-01' })).toBe('unavailable');
    expect(dayProblem('2027-02-01', { onlyDates: '2027-02-01' })).toBeNull();
    expect(dayProblem('2027-02-01', { onlyDates: '' })).toBe('unavailable');
    expect(dayProblem('2027-02-01', { isDateDisabled: d => weekday(d) === 0 })).toBe('unavailable');
  });
});
