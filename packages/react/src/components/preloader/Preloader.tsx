'use client';

import { preloaderVariants } from '@tessen-ui/core/contracts/preloader';
import { snap } from '@tessen-ui/core/motion';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface PreloaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Percentage loaded; at 100 the curtain lifts. */
  progress: number;
  /** Accessible name of the progress. */
  label?: string;
}

export const Preloader = forwardRef<HTMLDivElement, PreloaderProps>(function Preloader(
  { progress, label = 'Loading', className, children, ...rest },
  ref,
) {
  const percent = snap(progress, 0, 100, 1);
  const done = percent === 100;
  const resolved = preloaderVariants();
  const hidden = { ...inertWhen(!done), 'aria-hidden': done ? undefined : true };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-done={done ? '' : undefined}
    >
      <div className="t-preloader__content" {...hidden}>
        {children}
      </div>
      <div
        className="t-preloader__curtain"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        aria-valuenow={percent}
      >
        <span aria-hidden="true">{percent}</span>
        <span
          className="t-preloader__bar"
          aria-hidden="true"
          style={{ scale: `${percent / 100} 1` }}
        />
      </div>
    </div>
  );
});
