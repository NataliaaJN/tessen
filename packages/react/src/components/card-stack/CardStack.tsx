'use client';

import { cardStackVariants } from '@tessen-ui/core/contracts/card-stack';
import type { StackItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface CardStackProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: StackItem[];
  defaultExpanded?: boolean;
  expandLabel?: string;
  collapseLabel?: string;
}

export const CardStack = forwardRef<HTMLDivElement, CardStackProps>(function CardStack(
  {
    items,
    defaultExpanded = false,
    expandLabel = 'Show all',
    collapseLabel = 'Collapse',
    className,
    style,
    ...rest
  },
  ref,
) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const resolved = cardStackVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-expanded={expanded ? '' : undefined}
      style={{ ...style, '--_count': items.length } as CSSProperties}
    >
      <ul className="t-card-stack__list">
        {items.map((item, index) => (
          <li
            key={item.value}
            className="t-card-stack__item"
            aria-hidden={!expanded && index > 0 ? true : undefined}
            style={{ '--_i': index } as CSSProperties}
          >
            <span className="t-card-stack__title">{item.title}</span>
            {item.description && (
              <span className="t-card-stack__description">{item.description}</span>
            )}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="t-button"
        data-variant="ghost"
        data-size="sm"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? collapseLabel : expandLabel}
      </button>
    </div>
  );
});
