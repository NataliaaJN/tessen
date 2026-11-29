'use client';

import { compareSliderVariants } from '@tessen-ui/core/contracts/compare-slider';
import { forwardRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/cx.ts';

export interface CompareSliderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  before: ReactNode;
  after: ReactNode;
  /** Percentage of the first state shown at the start. */
  defaultValue?: number;
  /** Accessible name of the handle. */
  label?: string;
}

export const CompareSlider = forwardRef<HTMLDivElement, CompareSliderProps>(function CompareSlider(
  { before, after, defaultValue = 50, label = 'Compare', className, ...rest },
  ref,
) {
  const [value, setValue] = useState(defaultValue);
  const resolved = compareSliderVariants();
  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <div className="t-compare-slider__after">{after}</div>
      <div
        className="t-compare-slider__before"
        style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
      >
        {before}
      </div>
      <span
        className="t-compare-slider__divider"
        aria-hidden="true"
        style={{ left: `${value}%` }}
      />
      <input
        className="t-compare-slider__input"
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={label}
        onChange={(event) => setValue(Number(event.target.value))}
      />
    </div>
  );
});
