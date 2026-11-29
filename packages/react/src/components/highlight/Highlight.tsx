'use client';

import { highlightVariants, type HighlightVariantProps } from '@tessen-ui/core/contracts/highlight';
import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useReveal } from '../../internal/use-reveal.ts';

export interface HighlightProps
  extends
    HighlightVariantProps,
    Omit<HTMLAttributes<HTMLSpanElement>, keyof HighlightVariantProps> {}

export const Highlight = forwardRef<HTMLSpanElement, HighlightProps>(function Highlight(
  { effect, className, ...rest },
  ref,
) {
  const own = useRef<HTMLSpanElement>(null);
  const state = useReveal(own, false);
  const resolved = highlightVariants({ effect });
  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      data-state={state}
      className={cx(resolved.class, className)}
    />
  );
});
