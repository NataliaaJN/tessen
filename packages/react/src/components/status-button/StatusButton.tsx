'use client';

import {
  statusButtonVariants,
  type StatusButtonVariantProps,
} from '@tessen-ui/core/contracts/status-button';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface StatusButtonProps
  extends
    StatusButtonVariantProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof StatusButtonVariantProps | 'type'> {
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
}

export const StatusButton = forwardRef<HTMLButtonElement, StatusButtonProps>(function StatusButton(
  {
    status = 'idle',
    loadingLabel = 'Loading',
    successLabel = 'Done',
    errorLabel = 'Try again',
    className,
    children,
    ...rest
  },
  ref,
) {
  const resolved = statusButtonVariants({ status });
  const layers = [
    { id: 'idle', content: children },
    { id: 'loading', content: loadingLabel },
    { id: 'success', content: successLabel },
    { id: 'error', content: errorLabel },
  ];
  return (
    <button
      aria-live="polite"
      {...rest}
      {...resolved.attrs}
      ref={ref}
      type="button"
      aria-busy={status === 'loading' ? true : undefined}
      className={cx(resolved.class, className)}
    >
      {layers.map((layer) => (
        <span
          key={layer.id}
          className="t-status-button__layer"
          data-active={status === layer.id ? '' : undefined}
          aria-hidden={status === layer.id ? undefined : true}
        >
          {layer.id === 'loading' && (
            <span className="t-status-button__spinner" aria-hidden="true" />
          )}
          {layer.content}
        </span>
      ))}
    </button>
  );
});
