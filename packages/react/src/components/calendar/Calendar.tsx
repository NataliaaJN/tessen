'use client';

import {
  addDays,
  addMonths,
  calendarKey,
  calendarVariants,
  clampDate,
  dayLabel,
  isDateOutside,
  monthGrid,
  monthTitle,
  parseIsoDate,
  todayIso,
  weekdayNames,
  type CalendarVariantProps,
} from '@tessen-ui/core/contracts/calendar';
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable, useMergedRef } from '../../internal/use-controllable.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface CalendarProps
  extends CalendarVariantProps, Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  /** ISO date (`yyyy-mm-dd`); empty for none. */
  value?: string;
  /** Initial value when `value` is not used. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Runs every time a day is chosen, also when it was already selected. */
  onDateSelect?: (value: string) => void;
  min?: string;
  max?: string;
  /** BCP 47 tag used for month and day names. */
  locale?: string;
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: number;
  disabled?: boolean;
  previousLabel?: string;
  nextLabel?: string;
}

/** A month of days to pick one from. */
export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(
  {
    value,
    defaultValue = '',
    onValueChange,
    onDateSelect,
    min,
    max,
    locale = 'en-US',
    weekStartsOn = 1,
    size,
    disabled,
    previousLabel = 'Previous month',
    nextLabel = 'Next month',
    className,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [selected, setSelected] = useControllable(value, defaultValue, onValueChange);
  const valid = parseIsoDate(selected) ? selected : undefined;
  const [focused, setFocused] = useState(() => valid ?? clampDate(todayIso(), min, max));
  const [followed, setFollowed] = useState(valid);
  if (valid !== followed) {
    // The value changed from outside: show its month.
    setFollowed(valid);
    if (valid) setFocused(valid);
  }
  // Only known in the browser, so the server and the first client render agree.
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(todayIso()), []);

  const root = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(ref, root);
  const moveFocus = useRef(false);
  useIsoLayoutEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    root.current?.querySelector<HTMLElement>(`[data-date="${focused}"]`)?.focus();
  }, [focused]);

  const resolved = calendarVariants({ size });
  const first = `${focused.slice(0, 7)}-01`;
  const previousOff = disabled || (!!min && addDays(first, -1) < min);
  const nextOff = disabled || (!!max && addMonths(first, 1) > max);

  const choose = (day: string) => {
    if (disabled || isDateOutside(day, min, max)) return;
    setFocused(day);
    setSelected(day);
    onDateSelect?.(day);
  };

  function keyDown(event: KeyboardEvent, day: string) {
    const target = calendarKey(event.key, day, weekStartsOn, event.shiftKey);
    if (!target) return;
    event.preventDefault();
    const next = clampDate(target, min, max);
    if (next === focused) return;
    moveFocus.current = true;
    setFocused(next);
  }

  const navButton = (delta: 1 | -1, part: string, label: string, off: boolean) => (
    <button
      type="button"
      className="t-calendar__nav"
      data-part={part}
      aria-label={label}
      disabled={off}
      onClick={() => setFocused(clampDate(addMonths(focused, delta), min, max))}
    >
      <span aria-hidden="true">{delta < 0 ? '‹' : '›'}</span>
    </button>
  );

  return (
    <div {...rest} {...resolved.attrs} ref={merged} className={cx(resolved.class, className)}>
      <div className="t-calendar__header">
        {navButton(-1, 'previous', previousLabel, previousOff)}
        <div className="t-calendar__title" id={`${id}-title`} aria-live="polite">
          {monthTitle(focused, locale)}
        </div>
        {navButton(1, 'next', nextLabel, nextOff)}
      </div>
      <table className="t-calendar__grid" role="grid" aria-labelledby={`${id}-title`}>
        <thead>
          <tr>
            {weekdayNames(locale, weekStartsOn).map((weekday) => (
              <th
                key={weekday.long}
                className="t-calendar__weekday"
                scope="col"
                abbr={weekday.long}
              >
                {weekday.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthGrid(focused, weekStartsOn).map((week, row) => (
            <tr key={row}>
              {week.map((day, column) => (
                <td key={day ?? `empty-${column}`}>
                  {day && (
                    <button
                      type="button"
                      className="t-calendar__day"
                      data-date={day}
                      tabIndex={day === focused ? 0 : -1}
                      aria-label={dayLabel(day, locale)}
                      aria-pressed={day === valid}
                      aria-current={day === today ? 'date' : undefined}
                      aria-disabled={disabled || isDateOutside(day, min, max) || undefined}
                      onClick={() => choose(day)}
                      onKeyDown={(event) => keyDown(event, day)}
                    >
                      {Number(day.slice(8))}
                    </button>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
