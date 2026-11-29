'use client';

import { flipGridVariants } from '@tessen-ui/core/contracts/flip-grid';
import { flipPlay, flipSnapshot, type FlipSnapshot, type GridItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface FlipGridProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: GridItem[];
  /** Name of the filter that shows everything. */
  allLabel?: string;
  /** Column counts the person can switch between; the first one starts. Pieces become square. */
  columnOptions?: number[];
  /** Accessible name of the column buttons. */
  columnsLabel?: string;
}

export const FlipGrid = forwardRef<HTMLDivElement, FlipGridProps>(function FlipGrid(
  { items, allLabel = 'All', columnOptions, columnsLabel = 'Columns', className, ...rest },
  ref,
) {
  const list = useRef<HTMLUListElement>(null);
  const before = useRef<FlipSnapshot>(undefined);
  const [filter, setFilter] = useState<string>();
  const [chosen, setChosen] = useState<number>();
  const columns = chosen ?? columnOptions?.[0];
  const groups = [...new Set(items.map((item) => item.group))];
  const shown = items.filter((item) => !filter || item.group === filter);
  const resolved = flipGridVariants();

  useIsoLayoutEffect(() => {
    const previous = before.current;
    if (!previous || !list.current) return;
    before.current = undefined;
    flipPlay(list.current, previous);
  }, [filter, chosen]);

  /** Remembers where the pieces are, then applies a change for the effect above to play. */
  const change = (apply: () => void) => {
    if (list.current) before.current = flipSnapshot(list.current);
    apply();
  };
  const choose = (group: string | undefined) => {
    if (group !== filter) change(() => setFilter(group));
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
      {columnOptions && (
        <div className="t-flip-grid__filters" role="group" aria-label={columnsLabel}>
          {columnOptions.map((count) => (
            <button
              key={count}
              type="button"
              className="t-flip-grid__columns"
              aria-pressed={columns === count}
              onClick={() => {
                if (count !== columns) change(() => setChosen(count));
              }}
            >
              {count}
            </button>
          ))}
        </div>
      )}
      <div className="t-flip-grid__stage">
        <ul
          ref={list}
          className="t-flip-grid__list"
          data-columns={columns}
          style={columns ? ({ '--_columns': columns } as CSSProperties) : undefined}
        >
          {shown.map((item) => (
            <li key={item.value} className="t-flip-grid__item" data-value={item.value}>
              {item.icon && <span aria-hidden="true">{item.icon}</span>}
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});
