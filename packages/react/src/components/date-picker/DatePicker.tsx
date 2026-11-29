'use client';

import { dateText, parseIsoDate } from '@tessen-ui/core/contracts/calendar';
import {
  datePickerVariants,
  type DatePickerVariantProps,
} from '@tessen-ui/core/contracts/date-picker';
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { floatPanel } from '../../internal/float-panel.ts';
import { useControllable, useMergedRef } from '../../internal/use-controllable.ts';
import { useDismiss } from '../../internal/use-dismiss.ts';
import { Calendar } from '../calendar/index.ts';

export interface DatePickerProps
  extends
    DatePickerVariantProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  label: ReactNode;
  /** ISO date (`yyyy-mm-dd`); empty for none. */
  value?: string;
  /** Initial value when `value` is not used. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  min?: string;
  max?: string;
  locale?: string;
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: number;
  placeholder?: string;
  /** Name of the hidden input that carries the ISO date in a form. */
  name?: string;
  disabled?: boolean;
  previousLabel?: string;
  nextLabel?: string;
}

/** A button that shows a date and opens a calendar to change it. */
export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(
  {
    label,
    value,
    defaultValue = '',
    onValueChange,
    min,
    max,
    locale = 'en-US',
    weekStartsOn = 1,
    placeholder = 'Select a date',
    name,
    size,
    invalid,
    disabled,
    previousLabel,
    nextLabel,
    className,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(ref, root);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const resolved = datePickerVariants({ size, invalid });
  const text = parseIsoDate(current) ? dateText(current, locale) : '';

  useDismiss(root, open, () => setOpen(false));
  useEffect(() => {
    if (!open || !trigger.current || !panel.current) return;
    const stop = floatPanel(trigger.current, panel.current);
    panel.current.querySelector<HTMLElement>('.t-calendar__day[tabindex="0"]')?.focus();
    return stop;
  }, [open]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={merged}
      className={cx(resolved.class, className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!open || event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        close();
      }}
    >
      <span className="t-date-picker__label" id={`${id}-label`}>
        {label}
      </span>
      <button
        ref={trigger}
        type="button"
        id={`${id}-trigger`}
        className="t-date-picker__trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? `${id}-panel` : undefined}
        aria-labelledby={`${id}-label ${id}-trigger`}
        data-invalid={invalid ? '' : undefined}
        disabled={disabled}
        onClick={() => setOpen(!open)}
      >
        <span className="t-date-picker__value" data-placeholder={text ? undefined : ''}>
          {text || placeholder}
        </span>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M3 4h10v9H3zM3 7h10M6 2.5v3M10 2.5v3" />
        </svg>
      </button>
      {open && (
        <div
          ref={panel}
          id={`${id}-panel`}
          className="t-date-picker__panel"
          role="dialog"
          aria-labelledby={`${id}-label`}
        >
          <Calendar
            value={current}
            min={min}
            max={max}
            locale={locale}
            weekStartsOn={weekStartsOn}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
            onValueChange={setCurrent}
            onDateSelect={close}
          />
        </div>
      )}
      {name && <input type="hidden" name={name} value={current} disabled={disabled} />}
    </div>
  );
});
