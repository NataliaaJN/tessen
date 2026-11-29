'use client';

import { tagVariants, type TagVariantProps } from '@tessen-ui/core/contracts/tag';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface TagProps extends TagVariantProps, HTMLAttributes<HTMLSpanElement> {
  /** Shows a button that calls `onRemove`; the parent decides what disappears. */
  removable?: boolean;
  /** Accessible name of that button. Say what it removes. */
  removeLabel?: string;
  onRemove?: () => void;
}

export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { tone, size, removable, removeLabel = 'Remove', onRemove, className, children, ...rest },
  ref,
) {
  const resolved = tagVariants({ tone, size });
  return (
    <span {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <span className="t-tag__label">{children}</span>
      {removable && (
        <button type="button" className="t-tag__remove" aria-label={removeLabel} onClick={onRemove}>
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </span>
  );
});
