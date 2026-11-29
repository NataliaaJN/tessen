'use client';

import { quantityStackVariants } from '@tessen-ui/core/contracts/quantity-stack';
import { formatPrice } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface QuantityStackProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Name of the product. */
  label: string;
  /** Price of one unit. */
  price: number;
  /** ISO 4217 code. */
  currency?: string;
  locale?: string;
  max?: number;
  summaryLabel?: string;
  orderLabel?: string;
  addLabel?: string;
  removeLabel?: string;
  onQuantityChange?: (quantity: number) => void;
  onOrder?: (quantity: number) => void;
}

export const QuantityStack = forwardRef<HTMLDivElement, QuantityStackProps>(function QuantityStack(
  {
    label,
    price,
    currency = 'EUR',
    locale,
    max = 6,
    summaryLabel = 'Summary',
    orderLabel = 'Order',
    addLabel = 'Add one',
    removeLabel = 'Remove one',
    onQuantityChange,
    onOrder,
    className,
    ...rest
  },
  ref,
) {
  const [quantity, setQuantity] = useState(1);
  const [open, setOpen] = useState(false);
  const resolved = quantityStackVariants();
  const change = (next: number) => {
    setQuantity(next);
    onQuantityChange?.(next);
  };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-open={open ? '' : undefined}
    >
      <div className="t-quantity-stack__product">
        <span className="t-quantity-stack__pile" aria-hidden="true">
          {Array.from({ length: quantity }, (_, index) => (
            <span
              key={index}
              className="t-quantity-stack__unit"
              style={{ '--_i': index } as CSSProperties}
            />
          ))}
        </span>
        <span className="t-quantity-stack__about">
          <span className="t-quantity-stack__name">{label}</span>
          <span>{formatPrice(price, currency, locale)}</span>
          <span className="t-quantity-stack__counter">
            <button
              type="button"
              className="t-quantity-stack__step t-quantity-stack__remove"
              aria-label={removeLabel}
              disabled={quantity <= 1}
              onClick={() => change(quantity - 1)}
            >
              −
            </button>
            <output aria-live="polite">{quantity}</output>
            <button
              type="button"
              className="t-quantity-stack__step t-quantity-stack__add"
              aria-label={addLabel}
              disabled={quantity >= max}
              onClick={() => change(quantity + 1)}
            >
              +
            </button>
          </span>
        </span>
      </div>
      <div className="t-quantity-stack__fold" {...inertWhen(!open)}>
        <div className="t-quantity-stack__summary">
          <span className="t-quantity-stack__total">
            <span>
              {quantity} × {label}
            </span>
            <strong>{formatPrice(price * quantity, currency, locale)}</strong>
          </span>
          <button
            type="button"
            className="t-button t-quantity-stack__order"
            data-variant="primary"
            data-size="sm"
            onClick={() => onOrder?.(quantity)}
          >
            {orderLabel}
          </button>
        </div>
      </div>
      <button
        type="button"
        className="t-button t-quantity-stack__toggle"
        data-variant="ghost"
        data-size="sm"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {summaryLabel} · {formatPrice(price * quantity, currency, locale)}
      </button>
    </div>
  );
});
