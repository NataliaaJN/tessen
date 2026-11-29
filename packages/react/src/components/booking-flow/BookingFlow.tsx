'use client';

import { bookingFlowVariants } from '@tessen-ui/core/contracts/booking-flow';
import type { BookingDay } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';

export interface BookingFlowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  days: BookingDay[];
  confirmLabel?: string;
  confirmedLabel?: string;
  changeLabel?: string;
  onConfirm?: (choice: { day: string; time: string }) => void;
}

export const BookingFlow = forwardRef<HTMLDivElement, BookingFlowProps>(function BookingFlow(
  {
    days,
    confirmLabel = 'Confirm',
    confirmedLabel = 'Booked',
    changeLabel = 'Change',
    onConfirm,
    className,
    ...rest
  },
  ref,
) {
  const root = useRef<HTMLDivElement>(null);
  const [dayValue, setDay] = useState<string>();
  const [time, setTime] = useState<string>();
  const [booked, setBooked] = useState(false);
  const resolved = bookingFlowVariants();
  const day = days.find((entry) => entry.value === dayValue) ?? days[0];
  // The button that had the focus leaves with its view: hand it to the new one.
  const refocus = (selector: string) =>
    queueMicrotask(() => root.current?.querySelector<HTMLElement>(selector)?.focus());

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, root)}
      className={cx(resolved.class, className)}
      data-booked={booked ? '' : undefined}
    >
      {booked && day ? (
        <div className="t-booking-flow__receipt">
          <span className="t-booking-flow__check" aria-hidden="true">
            ✓
          </span>
          <span role="status">
            {confirmedLabel}: {day.weekday} {day.label}, {time}
          </span>
          <button
            type="button"
            className="t-button t-booking-flow__change"
            data-variant="ghost"
            data-size="sm"
            onClick={() => {
              setBooked(false);
              refocus('.t-booking-flow__day[aria-pressed="true"]');
            }}
          >
            {changeLabel}
          </button>
        </div>
      ) : (
        <>
          <div className="t-booking-flow__days">
            {days.map((entry) => (
              <button
                key={entry.value}
                type="button"
                className="t-booking-flow__day"
                aria-pressed={entry === day}
                onClick={() => {
                  setDay(entry.value);
                  setTime(undefined);
                }}
              >
                <span>{entry.weekday}</span>
                <span className="t-booking-flow__number">{entry.label}</span>
              </button>
            ))}
          </div>
          {/* A new key unfolds the hours again for each day. */}
          <div key={day?.value} className="t-booking-flow__times">
            {day?.times.map((entry, index) => (
              <button
                key={entry}
                type="button"
                className="t-booking-flow__time"
                aria-pressed={time === entry}
                style={{ '--_i': index } as CSSProperties}
                onClick={() => setTime(entry)}
              >
                {entry}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="t-button t-booking-flow__confirm"
            data-variant="primary"
            data-size="sm"
            disabled={!time}
            onClick={() => {
              if (!day || !time) return;
              setBooked(true);
              onConfirm?.({ day: day.value, time });
              refocus('.t-booking-flow__change');
            }}
          >
            {confirmLabel}
          </button>
        </>
      )}
    </div>
  );
});
