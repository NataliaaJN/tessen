'use client';

import {
  clampNumber,
  numberInputVariants,
  parseNumber,
  stepNumber,
  type NumberInputVariantProps,
} from '@tessen-ui/core/contracts/number-input';
import {
  forwardRef,
  useState,
  type CSSProperties,
  type InputHTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { useControlState } from '../../internal/field-context.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface NumberInputProps
  extends
    NumberInputVariantProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      'size' | 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'
    > {
  /** `null` is an empty field. */
  value?: number | null;
  /** Initial value when `value` is not used. */
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Accessible names of the two buttons, for translation. */
  decrementLabel?: string;
  incrementLabel?: string;
}

/** `className` and `style` style the wrapper; everything else (and the `ref`) is for the input. */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  {
    value,
    defaultValue = null,
    onValueChange,
    min,
    max,
    step = 1,
    size,
    invalid,
    disabled,
    readOnly,
    id,
    decrementLabel = 'Decrease',
    incrementLabel = 'Increase',
    className,
    style,
    onChange,
    onBlur,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const state = useControlState({
    invalid,
    disabled,
    readOnly,
    id,
    'aria-describedby': rest['aria-describedby'],
  });
  const [current, setCurrent] = useControllable<number | null>(value, defaultValue, onValueChange);
  // What is being typed ("1.", "-") until the field is left or stepped.
  const [draft, setDraft] = useState<string | null>(null);
  const resolved = numberInputVariants({ size, invalid: state.invalid });
  const bounds = { min, max };
  const locked = state.disabled || state.readOnly;

  const commit = (next: number | null) => {
    setDraft(null);
    if (next !== current) setCurrent(next);
  };
  const move = (direction: 1 | -1, times = 1) => {
    if (!locked) commit(stepNumber(current, direction, step * times, bounds));
  };
  const stuck = (direction: 1 | -1) =>
    current !== null && stepNumber(current, direction, step, bounds) === current;

  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    const actions: Record<string, (() => void) | undefined> = {
      ArrowUp: () => move(1),
      ArrowDown: () => move(-1),
      PageUp: () => move(1, 10),
      PageDown: () => move(-1, 10),
      Home: min === undefined || locked ? undefined : () => commit(min),
      End: max === undefined || locked ? undefined : () => commit(max),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  }

  const button = (direction: 1 | -1, part: string, label: string) => (
    <button
      type="button"
      className="t-number-input__button"
      data-part={part}
      tabIndex={-1}
      aria-label={label}
      disabled={locked || stuck(direction)}
      onClick={() => move(direction)}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d={direction > 0 ? 'M8 3.5v9M3.5 8h9' : 'M3.5 8h9'} />
      </svg>
    </button>
  );

  return (
    <div
      {...resolved.attrs}
      className={cx(resolved.class, className)}
      style={style as CSSProperties}
    >
      <input
        {...rest}
        ref={ref}
        id={state.id}
        className="t-number-input__control"
        type="text"
        inputMode="decimal"
        role="spinbutton"
        aria-valuenow={current ?? undefined}
        aria-valuemin={min}
        aria-valuemax={max}
        value={draft ?? (current === null ? '' : String(current))}
        disabled={state.disabled}
        readOnly={state.readOnly}
        required={state.required || rest.required}
        aria-invalid={state.invalid || undefined}
        aria-describedby={state.describedBy}
        onChange={(event) => {
          onChange?.(event);
          const text = event.target.value;
          setDraft(text);
          const next = parseNumber(text);
          if (next !== undefined && next !== current) setCurrent(next);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          commit(current === null ? null : clampNumber(current, bounds));
        }}
        onKeyDown={keyDown}
      />
      {/* After the control in the DOM, placed on both sides of it by CSS (order). */}
      {button(-1, 'decrement', decrementLabel)}
      {button(1, 'increment', incrementLabel)}
    </div>
  );
});
