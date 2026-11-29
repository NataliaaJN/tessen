'use client';

import { knobVariants } from '@tessen-ui/core/contracts/knob';
import { knobAngle, sliderKey, snap } from '@tessen-ui/core/motion';
import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface KnobProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'children'
> {
  /** Accessible name. */
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export const Knob = forwardRef<HTMLDivElement, KnobProps>(function Knob(
  {
    label,
    value,
    defaultValue = 50,
    onValueChange,
    min = 0,
    max = 100,
    step = 5,
    className,
    ...rest
  },
  ref,
) {
  const [raw, setValue] = useControllable<number>(value, defaultValue, onValueChange);
  const current = snap(raw, min, max, step);
  const origin = useRef<{ y: number; value: number }>(undefined);
  const resolved = knobVariants();
  const release = () => {
    origin.current = undefined;
  };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={current}
      className={cx(resolved.class, className)}
      onKeyDown={(event) => {
        const next = sliderKey(event.key, current, min, max, step);
        if (next === undefined) return;
        event.preventDefault();
        setValue(next);
      }}
      onPointerDown={(event) => {
        origin.current = { y: event.clientY, value: current };
        event.currentTarget.setPointerCapture?.(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!origin.current) return;
        // 150 px of vertical travel sweep the whole range.
        const delta = ((origin.current.y - event.clientY) / 150) * (max - min);
        const next = snap(origin.current.value + delta, min, max, step);
        if (next !== current) setValue(next);
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <span
        className="t-knob__needle"
        aria-hidden="true"
        style={{ rotate: `${knobAngle(current, min, max)}deg` }}
      />
      <span aria-hidden="true">{current}</span>
    </div>
  );
});
