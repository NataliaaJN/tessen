import { describe, expect, it } from 'vitest';
import {
  addDays,
  addFiles,
  addMonths,
  avatarOverflow,
  calendarKey,
  fileSizeText,
  matchOption,
  matchesAccept,
  meterSegments,
  monthGrid,
  multiSelectText,
  nextEnabled,
  otpClean,
  otpErase,
  otpWrite,
  panelPosition,
  parseIsoDate,
  parseNumber,
  splitterKey,
  stepNumber,
  toggleSelection,
  toolbarKey,
  treeKey,
  treeRows,
  weekdayNames,
} from '../src/index.ts';

describe('numbers', () => {
  it('steps without float noise and stays inside the limits', () => {
    expect(stepNumber(0.1, 1, 0.2, {})).toBe(0.3);
    expect(stepNumber(9, 1, 5, { max: 10 })).toBe(10);
    expect(stepNumber(null, 1, 1, { min: 3 })).toBe(3);
    expect(stepNumber(null, -1, 1, {})).toBe(0);
  });
  it('parses what is typed', () => {
    expect(parseNumber('')).toBeNull();
    expect(parseNumber('1,5')).toBe(1.5);
    expect(parseNumber('-')).toBeUndefined();
  });
});

describe('one-time codes', () => {
  it('cleans, writes and erases', () => {
    expect(otpClean(' 12-a3 ', 'numeric')).toBe('123');
    expect(otpClean('a b-1', 'text')).toBe('ab1');
    expect(otpWrite('', 3, '1', 4)).toEqual({ value: '1', focus: 1 });
    expect(otpWrite('1234', 1, '999999', 4)).toEqual({ value: '1999', focus: 3 });
    expect(otpErase('123', 1)).toEqual({ value: '13', focus: 1 });
    expect(otpErase('', 0)).toEqual({ value: '', focus: 0 });
  });
});

describe('lists', () => {
  const items = [
    { value: 'a', label: 'Apple' },
    { value: 'b', label: 'Banana', disabled: true },
    { value: 'c', label: 'Cherry' },
  ];
  it('skips disabled options and stops at the ends', () => {
    expect(nextEnabled(items, 0, 1)).toBe(2);
    expect(nextEnabled(items, 2, 1)).toBe(2);
    expect(matchOption(items, 0, 'c')).toBe(2);
    expect(matchOption(items, 0, 'b')).toBe(0);
  });
  it('selects and summarises', () => {
    expect(toggleSelection(['a'], 'c', false)).toEqual(['c']);
    expect(toggleSelection(['a', 'c'], 'a', true)).toEqual(['c']);
    expect(multiSelectText(items, ['c', 'a'], 3, '{count} selected')).toBe('Apple, Cherry');
    expect(multiSelectText(items, ['c', 'a'], 1, '{count} selected')).toBe('2 selected');
    expect(multiSelectText(items, [], 1, '{count}')).toBe('');
  });
});

describe('dates', () => {
  it('accepts only real ISO days', () => {
    expect(parseIsoDate('2026-02-28')).toBeDefined();
    expect(parseIsoDate('2026-02-29')).toBeUndefined();
    expect(parseIsoDate('0099-03-01')).toBeDefined();
    expect(parseIsoDate('tomorrow')).toBeUndefined();
  });
  it('moves across months and years', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2028-02-29', -12)).toBe('2027-02-28');
    expect(addMonths('2026-03-15', -3)).toBe('2025-12-15');
  });
  it('builds the weeks of a month', () => {
    const weeks = monthGrid('2026-03-05', 1);
    expect(weeks).toHaveLength(6);
    expect(weeks[0]).toEqual([null, null, null, null, null, null, '2026-03-01']);
    expect(weeks.flat().filter(Boolean)).toHaveLength(31);
    expect(monthGrid('2026-03-05', 0)[0]?.[0]).toBe('2026-03-01');
    expect(weekdayNames('en-US', 1)[0]?.long).toBe('Monday');
  });
  it('maps keys to days', () => {
    expect(calendarKey('Home', '2026-03-05', 1, false)).toBe('2026-03-02');
    expect(calendarKey('End', '2026-03-05', 1, false)).toBe('2026-03-08');
    expect(calendarKey('PageDown', '2026-03-05', 1, true)).toBe('2027-03-05');
    expect(calendarKey('a', '2026-03-05', 1, false)).toBeUndefined();
  });
});

describe('panels', () => {
  const viewport = { width: 400, height: 600 };
  const size = { width: 200, height: 300 };
  it('goes under the anchor, above when it only fits there, and stays inside', () => {
    const anchor = { top: 100, bottom: 130, left: 10, right: 110 };
    expect(panelPosition(anchor, size, viewport)).toEqual({ top: 134, left: 10 });
    expect(panelPosition({ ...anchor, top: 500, bottom: 530 }, size, viewport).top).toBe(196);
    expect(panelPosition({ ...anchor, left: 350 }, size, viewport).left).toBe(196);
    expect(panelPosition(anchor, size, viewport, true).left).toBe(4);
  });
});

describe('files', () => {
  const file = (name: string, size: number, type: string) => ({ name, size, type });
  it('matches the accept list', () => {
    expect(matchesAccept(file('A.PDF', 1, 'application/pdf'), '.pdf')).toBe(true);
    expect(matchesAccept(file('a.png', 1, 'image/png'), 'image/*')).toBe(true);
    expect(matchesAccept(file('a.png', 1, 'image/png'), 'text/plain')).toBe(false);
    expect(matchesAccept(file('a', 1, ''), undefined)).toBe(true);
  });
  it('applies type, size and count', () => {
    const a = file('a.txt', 10, 'text/plain');
    const big = file('big.txt', 100, 'text/plain');
    const result = addFiles([], [a, big, a], { multiple: true, maxSize: 50, maxFiles: 1 });
    expect(result.files).toEqual([a]);
    expect(result.rejected.map((r) => r.reason)).toEqual(['size', 'count']);
    expect(addFiles([a], [big], { maxSize: 50 }).files).toEqual([a]);
    expect(addFiles([a], [big], {}).files).toEqual([big]);
  });
  it('writes sizes', () => {
    expect([fileSizeText(820), fileSizeText(1500), fileSizeText(3_000_000)]).toEqual([
      '820 B',
      '1.5 kB',
      '3 MB',
    ]);
  });
});

describe('tree', () => {
  const nodes = [
    { value: 'a', label: 'Alpha', children: [{ value: 'a1', label: 'Child' }] },
    { value: 'b', label: 'Beta', children: [{ value: 'b1', label: 'Other' }] },
  ];
  it('lists only visible rows and answers keys', () => {
    const rows = treeRows(nodes, ['a']);
    expect(rows.map((r) => r.value)).toEqual(['a', 'a1', 'b']);
    expect(treeKey(rows, 'a1', 'ArrowLeft')).toEqual({ type: 'focus', value: 'a' });
    expect(treeKey(rows, 'a', '*')).toEqual({ type: 'expand', values: ['b'] });
    expect(treeKey(rows, 'a', 'b')).toEqual({ type: 'focus', value: 'b' });
    expect(treeKey(rows, 'b', 'ArrowDown')).toEqual({ type: 'focus', value: 'b' });
    expect(treeKey(rows, 'gone', 'Home')).toBeUndefined();
  });
});

describe('layout helpers', () => {
  it('cuts meters at the end of the bar', () => {
    const segments = meterSegments(
      [
        { label: 'a', value: 80 },
        { label: 'b', value: 40 },
        { label: 'c', value: -5 },
      ],
      100,
    );
    expect(segments.map((s) => s.percent)).toEqual([80, 20, 0]);
  });
  it('sums up avatars, moves in toolbars and resizes panes', () => {
    expect(avatarOverflow(4, 2)).toEqual({ shown: 2, hidden: 2 });
    expect(avatarOverflow(2)).toEqual({ shown: 2, hidden: 0 });
    expect(toolbarKey('ArrowRight', 2, 3, false)).toBe(0);
    expect(toolbarKey('ArrowDown', 0, 3, false)).toBeUndefined();
    expect(splitterKey('ArrowLeft', 12, { min: 10, max: 90, step: 5 }, false)).toBe(10);
  });
});
