'use client';

import { splitRevealVariants } from '@tessen-ui/core/contracts/split-reveal';
import { forwardRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface SplitRevealProps extends HTMLAttributes<HTMLDivElement> {
  defaultOpen?: boolean;
  openLabel?: string;
  closeLabel?: string;
}

export const SplitReveal = forwardRef<HTMLDivElement, SplitRevealProps>(function SplitReveal(
  { defaultOpen = false, openLabel = 'Open', closeLabel = 'Close', className, children, ...rest },
  ref,
) {
  const [open, setOpen] = useState(defaultOpen);
  const resolved = splitRevealVariants();
  const hidden = { ...inertWhen(!open), 'aria-hidden': open ? undefined : true };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-open={open ? '' : undefined}
    >
      <div className="t-split-reveal__content" {...hidden}>
        {children}
      </div>
      <span className="t-split-reveal__half" data-half="top" aria-hidden="true" />
      <span className="t-split-reveal__half" data-half="bottom" aria-hidden="true" />
      <button
        type="button"
        className="t-button t-split-reveal__toggle"
        data-variant="primary"
        data-size="sm"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? closeLabel : openLabel}
      </button>
    </div>
  );
});
