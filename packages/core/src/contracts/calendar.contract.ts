import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const calendarVariants = defineVariants({
  base: 't-calendar',
  variants: { size: ['md', 'sm'] },
  defaults: { size: 'md' },
});

export type CalendarVariantProps = NonNullable<Parameters<typeof calendarVariants>[0]>;

// Dates travel as ISO `yyyy-mm-dd` strings: no time zone can move them to another day, and they
// compare correctly as text. All arithmetic runs in UTC.

const pad = (n: number, size = 2): string => String(n).padStart(size, '0');

export const toIsoDate = (date: Date): string =>
  `${pad(date.getUTCFullYear(), 4)}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;

/** The date of an ISO string, or `undefined` when it is not a real day. */
export function parseIsoDate(text: string | undefined | null): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? '');
  if (!match) return undefined;
  const date = new Date(Date.UTC(2000, 0, 1));
  date.setUTCFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return toIsoDate(date) === text ? date : undefined;
}

/** Today in the person's own time zone. */
export function todayIso(now: Date = new Date()): string {
  return `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** `iso` must be a valid date, here and in the helpers below. */
export function addDays(iso: string, days: number): string {
  const date = parseIsoDate(iso) as Date;
  date.setUTCDate(date.getUTCDate() + days);
  return toIsoDate(date);
}

/** Same day `months` later, or the last day of that month when it is shorter. */
export function addMonths(iso: string, months: number): string {
  const date = parseIsoDate(iso) as Date;
  const day = date.getUTCDate();
  // Day 0 of the following month is the last day of the target one.
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months + 1, 0);
  date.setUTCDate(Math.min(day, date.getUTCDate()));
  return toIsoDate(date);
}

/** Position of a date in its week (0-6) when weeks start on `weekStartsOn` (0 = Sunday). */
export const weekdayIndex = (iso: string, weekStartsOn: number): number =>
  ((parseIsoDate(iso) as Date).getUTCDay() - weekStartsOn + 7) % 7;

/** The weeks of the month of `iso`; `null` marks the cells of the neighbouring months. */
export function monthGrid(iso: string, weekStartsOn: number): (string | null)[][] {
  const first = `${iso.slice(0, 7)}-01`;
  const days = Number(addDays(addMonths(first, 1), -1).slice(8));
  const cells: (string | null)[] = [
    ...Array.from({ length: weekdayIndex(first, weekStartsOn) }, () => null),
    ...Array.from({ length: days }, (_, i) => addDays(first, i)),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

export const isDateOutside = (iso: string, min?: string, max?: string): boolean =>
  (!!min && iso < min) || (!!max && iso > max);

export function clampDate(iso: string, min?: string, max?: string): string {
  if (min && iso < min) return min;
  return max && iso > max ? max : iso;
}

/** Where a key moves the focused day, or `undefined` for keys the grid does not handle. */
export function calendarKey(
  key: string,
  iso: string,
  weekStartsOn: number,
  shift: boolean,
): string | undefined {
  switch (key) {
    case 'ArrowLeft':
      return addDays(iso, -1);
    case 'ArrowRight':
      return addDays(iso, 1);
    case 'ArrowUp':
      return addDays(iso, -7);
    case 'ArrowDown':
      return addDays(iso, 7);
    case 'Home':
      return addDays(iso, -weekdayIndex(iso, weekStartsOn));
    case 'End':
      return addDays(iso, 6 - weekdayIndex(iso, weekStartsOn));
    case 'PageUp':
      return addMonths(iso, shift ? -12 : -1);
    case 'PageDown':
      return addMonths(iso, shift ? 12 : 1);
    default:
      return undefined;
  }
}

const format = (iso: string, locale: string, options: Intl.DateTimeFormatOptions): string =>
  new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(parseIsoDate(iso));

/** "March 2026" */
export const monthTitle = (iso: string, locale: string): string =>
  format(iso, locale, { month: 'long', year: 'numeric' });

/** "Thursday, March 5, 2026": the accessible name of a day. */
export const dayLabel = (iso: string, locale: string): string =>
  format(iso, locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** The date as the closed DatePicker shows it. */
export const dateText = (iso: string, locale: string): string =>
  format(iso, locale, { day: 'numeric', month: 'short', year: 'numeric' });

/** Column headers, starting on `weekStartsOn`. */
export function weekdayNames(
  locale: string,
  weekStartsOn: number,
): { short: string; long: string }[] {
  // 2023-01-01 was a Sunday.
  return Array.from({ length: 7 }, (_, i) => {
    const iso = addDays('2023-01-01', weekStartsOn + i);
    return {
      short: format(iso, locale, { weekday: 'short' }),
      long: format(iso, locale, { weekday: 'long' }),
    };
  });
}

/** Fixture: March 2026 with the 5th selected, English, weeks starting on Monday. */
const march = { defaultValue: '2026-03-05', locale: 'en-US' };
const day = (iso: string) => `[data-date="${iso}"]`;
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'shows the month of the value in a grid and marks the selected day',
    props: { extra: march },
    expect: {
      classes: ['t-calendar'],
      attrs: { 'data-size': 'md' },
      within: {
        '.t-calendar__title': { text: 'March 2026' },
        [day('2026-03-05')]: { attrs: { tabindex: '0', 'aria-pressed': 'true' } },
        [day('2026-03-06')]: { attrs: { tabindex: '-1', 'aria-pressed': 'false' } },
      },
      queries: [
        { role: 'grid', name: 'March 2026' },
        { role: 'button', name: 'Previous month' },
        { role: 'button', name: 'Next month' },
      ],
    },
  },
  {
    id: 'select',
    describe: 'clicking a day selects it and reports the ISO date',
    props: { extra: march },
    steps: [{ do: 'click', target: day('2026-03-12') }],
    expect: {
      emitted: ['2026-03-12'],
      within: { [day('2026-03-12')]: { attrs: { 'aria-pressed': 'true' } } },
    },
  },
  {
    id: 'month-buttons',
    describe: 'the header buttons change the visible month without selecting',
    props: { extra: march },
    steps: [{ do: 'click', target: '[data-part="next"]' }],
    expect: { emitted: [], within: { '.t-calendar__title': { text: 'April 2026' } } },
  },
  {
    id: 'keyboard',
    describe: 'arrows move the focused day, crossing into other months',
    props: { extra: march },
    steps: [
      { do: 'key', key: 'ArrowUp', target: day('2026-03-05') },
      { do: 'key', key: 'ArrowLeft' },
    ],
    expect: {
      emitted: [],
      within: {
        '.t-calendar__title': { text: 'February 2026' },
        [day('2026-02-25')]: { focused: true },
      },
    },
  },
  {
    id: 'limits',
    describe: 'days outside min and max cannot be chosen',
    props: { extra: { ...march, min: '2026-03-03', max: '2026-03-20' } },
    expect: {
      within: {
        [day('2026-03-02')]: { attrs: { 'aria-disabled': 'true' } },
        [day('2026-03-03')]: { attrs: { 'aria-disabled': null } },
        '[data-part="previous"]': { attrs: { disabled: '' } },
        '[data-part="next"]': { attrs: { disabled: '' } },
      },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { extra: march, class: 'custom' },
    expect: { classes: ['t-calendar', 'custom'] },
  },
];

export const calendarContract = defineContract({
  name: 'Calendar',
  names: { vue: 'TCalendar', react: 'Calendar' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/grid/',
  anatomy: ['root', 'header', 'title', 'nav', 'grid', 'weekday', 'day'],
  props: [
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'min', type: 'string' },
    { name: 'max', type: 'string' },
    { name: 'locale', type: 'string', default: 'en-US' },
    { name: 'weekStartsOn', type: 'string', default: '1' },
    { name: 'size', type: 'enum', values: calendarVariants.config.variants.size, default: 'md' },
    { name: 'disabled', type: 'boolean', default: false },
    { name: 'previousLabel', type: 'string', default: 'Previous month' },
    { name: 'nextLabel', type: 'string', default: 'Next month' },
  ],
  cases,
});
