'use client';

import { cardFanVariants } from '@tessen-ui/core/contracts/card-fan';
import type { MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface CardFanProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'children'
> {
  items: MotionItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const CardFan = forwardRef<HTMLDivElement, CardFanProps>(function CardFan(
  { items, value, defaultValue, onValueChange, className, ...rest },
  ref,
) {
  const [current, setCurrent] = useControllable<string | undefined>(
    value,
    defaultValue,
    onValueChange as ((next: string | undefined) => void) | undefined,
  );
  const resolved = cardFanVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      role="group"
      className={cx(resolved.class, className)}
    >
      {items.map((item, index) => (
        <button
          key={item.value}
          type="button"
          className="t-card-fan__card"
          aria-pressed={current === item.value}
          style={{ '--_offset': index - (items.length - 1) / 2 } as CSSProperties}
          onClick={() => setCurrent(item.value)}
        >
          {item.icon && (
            <span className="t-card-fan__icon" aria-hidden="true">
              {item.icon}
            </span>
          )}
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
});
