'use client';

import { progressRingVariants } from '@tessen-ui/core/contracts/progress-ring';
import { snap } from '@tessen-ui/core/motion';
import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useReveal } from '../../internal/use-reveal.ts';

export interface ProgressRingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Percentage, from 0 to 100. */
  value: number;
  /** Accessible name. */
  label: string;
}

export const ProgressRing = forwardRef<HTMLDivElement, ProgressRingProps>(function ProgressRing(
  { value, label, className, ...rest },
  ref,
) {
  const own = useRef<HTMLDivElement>(null);
  const state = useReveal(own, false);
  const percent = snap(value, 0, 100, 1);
  const resolved = progressRingVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={cx(resolved.class, className)}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="t-progress-ring__track" cx="50" cy="50" r="44" />
        <circle
          className="t-progress-ring__fill"
          cx="50"
          cy="50"
          r="44"
          pathLength={100}
          style={{ strokeDashoffset: state === 'hidden' ? 100 : 100 - percent }}
        />
      </svg>
      <span aria-hidden="true">{percent}%</span>
    </div>
  );
});
