'use client';

import { swapGridVariants } from '@tessen-ui/core/contracts/swap-grid';
import { createSwap, swapItems, type MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface SwapGridProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: MotionItem[];
  /** The new order, as item values. */
  onSwap?: (values: string[]) => void;
  /** Accessible name of the grid: say how to swap. */
  label?: string;
}

export const SwapGrid = forwardRef<HTMLDivElement, SwapGridProps>(function SwapGrid(
  { items, onSwap, label = 'Choose two pieces to swap them', className, ...rest },
  ref,
) {
  const list = useRef<HTMLUListElement>(null);
  const [order, setOrder] = useState(() => items.map((item) => item.value));
  const [source, setSource] = useState(items);
  const [selected, setSelected] = useState<string>();
  const resolved = swapGridVariants();
  if (source !== items) {
    setSource(items);
    setOrder(items.map((item) => item.value));
  }

  // The controller outlives renders, so it reads the latest order and callback from here.
  const latest = useRef({ order, onSwap });
  latest.current = { order, onSwap };
  const [swap] = useState(() =>
    createSwap({
      list: () => list.current,
      swap: (a, b) => {
        const { order: now, onSwap: report } = latest.current;
        const next = swapItems(now, now.indexOf(a), now.indexOf(b));
        latest.current.order = next;
        setOrder(next);
        report?.(next);
      },
    }),
  );
  useIsoLayoutEffect(() => swap.rendered(), [order]);
  useEffect(() => swap.destroy, [swap]);

  const choose = (value: string, detail: number) => {
    if (swap.wasDrag(detail)) return;
    if (selected === undefined) return setSelected(value);
    if (selected !== value) swap.exchange(selected, value);
    setSelected(undefined);
  };

  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <ul ref={list} className="t-swap-grid__list" aria-label={label}>
        {order.map((value) => {
          const item = items.find((entry) => entry.value === value);
          if (!item) return null;
          return (
            <li
              key={value}
              className="t-swap-grid__item"
              data-value={value}
              onPointerDown={(event) => swap.press(value, event.nativeEvent)}
            >
              <button
                type="button"
                className="t-swap-grid__piece"
                aria-pressed={selected === value}
                onClick={(event) => choose(value, event.detail)}
              >
                {item.icon && (
                  <span className="t-swap-grid__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
