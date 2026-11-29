'use client';

import { receiptVariants } from '@tessen-ui/core/contracts/receipt';
import type { StackItem } from '@tessen-ui/core/motion';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface ReceiptProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  title: string;
  /** Each line: `title` on the left, `description` (the amount) on the right. */
  items: StackItem[];
  /** Feeds the paper out. */
  open?: boolean;
}

export const Receipt = forwardRef<HTMLDivElement, ReceiptProps>(function Receipt(
  { title, items, open = false, className, ...rest },
  ref,
) {
  const resolved = receiptVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-open={open ? '' : undefined}
    >
      <div className="t-receipt__slot" aria-hidden="true" />
      <div className="t-receipt__mouth" aria-hidden={open ? undefined : true}>
        <div className="t-receipt__clip">
          <div className="t-receipt__paper">
            <p className="t-receipt__title">{title}</p>
            <ul className="t-receipt__lines">
              {items.map((item) => (
                <li key={item.value} className="t-receipt__line">
                  <span>{item.title}</span>
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
});
