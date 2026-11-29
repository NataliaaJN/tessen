'use client';

import {
  tactileButtonVariants,
  type TactileButtonVariantProps,
} from '@tessen-ui/core/contracts/tactile-button';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface TactileButtonProps
  extends
    TactileButtonVariantProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof TactileButtonVariantProps> {}

export const TactileButton = forwardRef<HTMLButtonElement, TactileButtonProps>(
  function TactileButton({ tone, type = 'button', className, ...rest }, ref) {
    const resolved = tactileButtonVariants({ tone });
    return (
      <button
        {...rest}
        {...resolved.attrs}
        ref={ref}
        type={type}
        className={cx(resolved.class, className)}
      />
    );
  },
);
