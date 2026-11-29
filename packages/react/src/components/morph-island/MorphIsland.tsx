'use client';

import { morphIslandVariants } from '@tessen-ui/core/contracts/morph-island';
import { forwardRef, useId, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface MorphIslandProps extends HTMLAttributes<HTMLDivElement> {
  /** Text of the pill. */
  label: string;
  defaultOpen?: boolean;
}

export const MorphIsland = forwardRef<HTMLDivElement, MorphIslandProps>(function MorphIsland(
  { label, defaultOpen = false, className, children, onKeyDown, ...rest },
  ref,
) {
  const [open, setOpen] = useState(defaultOpen);
  const trigger = useRef<HTMLButtonElement>(null);
  const region = useId();
  const resolved = morphIslandVariants();
  const closed = inertWhen(!open);
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-open={open ? '' : undefined}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key !== 'Escape') return;
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="t-morph-island__trigger"
        aria-expanded={open}
        aria-controls={region}
        onClick={() => setOpen(!open)}
      >
        {label}
      </button>
      <div id={region} className="t-morph-island__region" {...closed}>
        <div className="t-morph-island__clip">
          <div className="t-morph-island__content">{children}</div>
        </div>
      </div>
    </div>
  );
});
