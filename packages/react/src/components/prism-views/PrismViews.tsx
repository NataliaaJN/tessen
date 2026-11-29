'use client';

import { prismViewsVariants } from '@tessen-ui/core/contracts/prism-views';
import { shortestTurn, type StatItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface PrismViewsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: StatItem[];
  /** Accessible name of the view buttons. */
  label?: string;
  onValueChange?: (value: string) => void;
}

export const PrismViews = forwardRef<HTMLDivElement, PrismViewsProps>(function PrismViews(
  { items, label = 'Views', onValueChange, className, ...rest },
  ref,
) {
  const [view, setView] = useState({ index: 0, turn: 0 });
  const resolved = prismViewsVariants();
  const sides = Math.max(items.length, 3);
  const step = 360 / sides;
  const show = (index: number) => {
    const item = items[index];
    if (index === view.index || !item) return;
    setView({ index, turn: shortestTurn(view.turn, -index * step) });
    onValueChange?.(item.value);
  };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      style={{ '--_depth': 0.5 / Math.tan(Math.PI / sides), ...rest.style } as CSSProperties}
    >
      <div className="t-prism-views__stage">
        <div
          className="t-prism-views__prism"
          style={{ '--_turn': `${view.turn}deg` } as CSSProperties}
        >
          {items.map((item, index) => (
            <div
              key={item.value}
              className="t-prism-views__face"
              aria-hidden={index === view.index ? undefined : true}
              style={{ '--_angle': `${index * step}deg` } as CSSProperties}
            >
              <span className="t-prism-views__title">{item.title}</span>
              {item.stat && <span className="t-prism-views__stat">{item.stat}</span>}
              {item.description && (
                <span className="t-prism-views__description">{item.description}</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="t-prism-views__tabs" role="group" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.value}
            type="button"
            className="t-prism-views__tab"
            aria-pressed={index === view.index}
            onClick={() => show(index)}
          >
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
});
