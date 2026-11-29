'use client';

import { loaderVariants, type LoaderVariantProps } from '@tessen-ui/core/contracts/loader';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface LoaderProps
  extends
    LoaderVariantProps,
    Omit<HTMLAttributes<HTMLSpanElement>, keyof LoaderVariantProps | 'children'> {
  /** Accessible name of the wait. */
  label?: string;
}

export const Loader = forwardRef<HTMLSpanElement, LoaderProps>(function Loader(
  { variant, label = 'Loading', className, ...rest },
  ref,
) {
  const resolved = loaderVariants({ variant });
  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={ref}
      role="status"
      aria-label={label}
      className={cx(resolved.class, className)}
    >
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="t-loader__part"
          aria-hidden="true"
          style={{ '--_i': index } as CSSProperties}
        />
      ))}
    </span>
  );
});
