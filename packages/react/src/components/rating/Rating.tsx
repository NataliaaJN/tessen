'use client';

import {
  ratingText,
  ratingVariants,
  type RatingVariantProps,
} from '@tessen-ui/core/contracts/rating';
import { forwardRef, useId, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface RatingProps
  extends RatingVariantProps, Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: number;
  /** Initial value when `value` is not used. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  /** Shared `name` of the radios (form participation). Generated when omitted. */
  name?: string;
  /** Shows the value without letting anyone change it. */
  readOnly?: boolean;
  disabled?: boolean;
}

/** Give it an accessible name (`aria-label` or `aria-labelledby`). */
export const Rating = forwardRef<HTMLDivElement, RatingProps>(function Rating(
  {
    value,
    defaultValue = 0,
    onValueChange,
    max = 5,
    name,
    size,
    readOnly,
    disabled,
    className,
    'aria-label': ariaLabel,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  const resolved = ratingVariants({ size });
  const text = ratingText(current, max);
  const label = readOnly ? (ariaLabel ? `${ariaLabel}: ${text}` : text) : ariaLabel;
  const Item = readOnly ? 'span' : 'label';
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      role={readOnly ? 'img' : 'radiogroup'}
      aria-label={label}
      data-readonly={readOnly ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
    >
      {Array.from({ length: max }, (_, i) => i + 1).map((star) => (
        <Item key={star} className="t-rating__item" data-filled={star <= current ? '' : undefined}>
          {!readOnly && (
            <input
              className="t-rating__input"
              type="radio"
              name={name ?? `t-rating-${id}`}
              value={star}
              checked={star === current}
              disabled={disabled}
              aria-label={ratingText(star, max)}
              onChange={() => setCurrent(star)}
            />
          )}
          <svg className="t-rating__star" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L2.9 9.4l6.3-.9z" />
          </svg>
        </Item>
      ))}
    </div>
  );
});
