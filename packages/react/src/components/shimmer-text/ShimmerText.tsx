'use client';

import {
  shimmerTextVariants,
  type ShimmerTextVariantProps,
} from '@tessen-ui/core/contracts/shimmer-text';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface ShimmerTextProps
  extends
    ShimmerTextVariantProps,
    Omit<HTMLAttributes<HTMLSpanElement>, keyof ShimmerTextVariantProps> {}

export const ShimmerText = forwardRef<HTMLSpanElement, ShimmerTextProps>(function ShimmerText(
  { paused, className, ...rest },
  ref,
) {
  const resolved = shimmerTextVariants({ paused });
  return <span {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)} />;
});
