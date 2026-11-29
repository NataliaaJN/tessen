'use client';

import { stackingCardsVariants } from '@tessen-ui/core/contracts/stacking-cards';
import { stackCovered, type StackItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface StackingCardsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: StackItem[];
  /** Accessible name of the scrolling area. */
  label?: string;
}

export const StackingCards = forwardRef<HTMLDivElement, StackingCardsProps>(function StackingCards(
  { items, label = 'Cards', className, ...rest },
  ref,
) {
  const list = useRef<HTMLUListElement>(null);
  const resolved = stackingCardsVariants();
  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <div
        className="t-stacking-cards__scroll"
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={() => list.current && stackCovered(list.current.children)}
      >
        <ul ref={list} className="t-stacking-cards__list">
          {items.map((item, index) => (
            <li
              key={item.value}
              className="t-stacking-cards__card"
              style={{ '--_i': index } as CSSProperties}
            >
              <span className="t-stacking-cards__title">{item.title}</span>
              {item.description && (
                <span className="t-stacking-cards__description">{item.description}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});
