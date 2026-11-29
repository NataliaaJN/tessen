'use client';

import { veilVariants } from '@tessen-ui/core/contracts/veil';
import { forwardRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface VeilProps extends HTMLAttributes<HTMLDivElement> {
  defaultRevealed?: boolean;
  revealLabel?: string;
  hideLabel?: string;
}

export const Veil = forwardRef<HTMLDivElement, VeilProps>(function Veil(
  {
    defaultRevealed = false,
    revealLabel = 'Show',
    hideLabel = 'Hide',
    className,
    children,
    ...rest
  },
  ref,
) {
  const [revealed, setRevealed] = useState(defaultRevealed);
  const resolved = veilVariants();
  const hidden = { ...inertWhen(!revealed), 'aria-hidden': revealed ? undefined : true };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-revealed={revealed ? '' : undefined}
    >
      <div className="t-veil__content" {...hidden}>
        {children}
      </div>
      <button
        type="button"
        className="t-button"
        data-variant="outline"
        data-size="sm"
        aria-expanded={revealed}
        onClick={() => setRevealed(!revealed)}
      >
        {revealed ? hideLabel : revealLabel}
      </button>
    </div>
  );
});
