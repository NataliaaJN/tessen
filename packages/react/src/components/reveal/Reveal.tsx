'use client';

import { revealVariants, type RevealVariantProps } from '@tessen-ui/core/contracts/reveal';
import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useReveal } from '../../internal/use-reveal.ts';

export interface RevealProps
  extends RevealVariantProps, Omit<HTMLAttributes<HTMLDivElement>, keyof RevealVariantProps> {
  /** Hides again when it leaves the viewport. */
  repeat?: boolean;
}

export const Reveal = forwardRef<HTMLDivElement, RevealProps>(function Reveal(
  { effect, stagger, repeat = false, className, ...rest },
  ref,
) {
  const own = useRef<HTMLDivElement>(null);
  const state = useReveal(own, repeat);
  const resolved = revealVariants({ effect, stagger });
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      data-state={state}
      className={cx(resolved.class, className)}
    />
  );
});
