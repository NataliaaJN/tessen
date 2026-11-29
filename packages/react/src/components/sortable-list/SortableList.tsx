'use client';

import { sortableListVariants } from '@tessen-ui/core/contracts/sortable-list';
import { motionAllowed, moveItem, type MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface SortableListProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
  items: MotionItem[];
  /** The new order, as item values. */
  onReorder?: (values: string[]) => void;
  moveUpLabel?: string;
  moveDownLabel?: string;
}

export const SortableList = forwardRef<HTMLOListElement, SortableListProps>(function SortableList(
  { items, onReorder, moveUpLabel = 'Move up', moveDownLabel = 'Move down', className, ...rest },
  ref,
) {
  const list = useRef<HTMLOListElement>(null);
  const [order, setOrder] = useState(items);
  const [source, setSource] = useState(items);
  const [dragging, setDragging] = useState<string>();
  const before = useRef(new Map<string | undefined, number>());
  const resolved = sortableListVariants();
  if (source !== items) {
    setSource(items);
    setOrder(items);
  }

  const rows = () => [...(list.current?.children ?? [])] as HTMLElement[];

  // Plays each row from where it was to where it is now (FLIP).
  useIsoLayoutEffect(() => {
    for (const row of rows()) {
      const delta = (before.current.get(row.dataset['value']) ?? row.offsetTop) - row.offsetTop;
      if (!delta || typeof row.animate !== 'function' || !motionAllowed(row)) continue;
      row.animate([{ translate: `0 ${delta}px` }, { translate: '0 0' }], {
        duration: 260,
        easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      });
    }
    before.current.clear();
  }, [order]);

  const move = (from: number, to: number) => {
    const next = moveItem(order, from, to);
    if (next.every((item, index) => item === order[index])) return;
    before.current = new Map(rows().map((row) => [row.dataset['value'], row.offsetTop]));
    setOrder(next);
    onReorder?.(next.map((item) => item.value));
  };

  return (
    <ol
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, list)}
      className={cx(resolved.class, className)}
    >
      {order.map((item, index) => (
        <li
          key={item.value}
          className="t-sortable-list__item"
          draggable
          data-value={item.value}
          data-dragging={dragging === item.value ? '' : undefined}
          onDragStart={(event) => {
            setDragging(item.value);
            event.dataTransfer?.setData('text/plain', item.value);
          }}
          onDragEnter={(event) => {
            event.preventDefault();
            const from = order.findIndex((entry) => entry.value === dragging);
            if (from >= 0) move(from, index);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => event.preventDefault()}
          onDragEnd={() => setDragging(undefined)}
        >
          <span className="t-sortable-list__label">{item.label}</span>
          <button
            type="button"
            className="t-sortable-list__move"
            aria-label={`${moveUpLabel}: ${item.label}`}
            disabled={index === 0}
            onClick={() => move(index, index - 1)}
          >
            <span aria-hidden="true">↑</span>
          </button>
          <button
            type="button"
            className="t-sortable-list__move"
            aria-label={`${moveDownLabel}: ${item.label}`}
            disabled={index === order.length - 1}
            onClick={() => move(index, index + 1)}
          >
            <span aria-hidden="true">↓</span>
          </button>
        </li>
      ))}
    </ol>
  );
});
