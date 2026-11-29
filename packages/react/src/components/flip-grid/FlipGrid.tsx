'use client';

import { flipGridVariants } from '@tessen-ui/core/contracts/flip-grid';
import { motionAllowed, type GridItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface FlipGridProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: GridItem[];
  /** Name of the filter that shows everything. */
  allLabel?: string;
}

export const FlipGrid = forwardRef<HTMLDivElement, FlipGridProps>(function FlipGrid(
  { items, allLabel = 'All', className, ...rest },
  ref,
) {
  const list = useRef<HTMLUListElement>(null);
  const before = useRef<Map<string | undefined, { x: number; y: number }>>(undefined);
  const [filter, setFilter] = useState<string>();
  const groups = [...new Set(items.map((item) => item.group))];
  const shown = items.filter((item) => !filter || item.group === filter);
  const resolved = flipGridVariants();
  const cells = () => [...(list.current?.children ?? [])] as HTMLElement[];

  // Plays each piece from where it was; new ones fade in (FLIP).
  useIsoLayoutEffect(() => {
    const previous = before.current;
    if (!previous) return;
    before.current = undefined;
    for (const cell of cells()) {
      if (typeof cell.animate !== 'function' || !motionAllowed(cell)) continue;
      const from = previous.get(cell.dataset['value']);
      const frames = from
        ? [
            { translate: `${from.x - cell.offsetLeft}px ${from.y - cell.offsetTop}px` },
            { translate: '0 0' },
          ]
        : [
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1 },
          ];
      cell.animate(frames, { duration: 320, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    }
  }, [filter]);

  const choose = (group: string | undefined) => {
    before.current = new Map(
      cells().map((cell) => [cell.dataset['value'], { x: cell.offsetLeft, y: cell.offsetTop }]),
    );
    setFilter(group);
  };

  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <div className="t-flip-grid__filters" role="group" aria-label={allLabel}>
        <button
          type="button"
          className="t-flip-grid__filter"
          aria-pressed={!filter}
          onClick={() => choose(undefined)}
        >
          {allLabel}
        </button>
        {groups.map((group) => (
          <button
            key={group}
            type="button"
            className="t-flip-grid__filter"
            aria-pressed={filter === group}
            onClick={() => choose(group)}
          >
            {group}
          </button>
        ))}
      </div>
      <ul ref={list} className="t-flip-grid__list">
        {shown.map((item) => (
          <li key={item.value} className="t-flip-grid__item" data-value={item.value}>
            {item.icon && <span aria-hidden="true">{item.icon}</span>}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
