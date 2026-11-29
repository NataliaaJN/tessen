'use client';

import { gatherSelectVariants } from '@tessen-ui/core/contracts/gather-select';
import type { MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface GatherSelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: MotionItem[];
  actionLabel?: string;
  clearLabel?: string;
  /** Follows the count, as in "2 selected". */
  countLabel?: string;
  /** The chosen values, when the action runs. */
  onGroup?: (values: string[]) => void;
}

export const GatherSelect = forwardRef<HTMLDivElement, GatherSelectProps>(function GatherSelect(
  {
    items,
    actionLabel = 'Group',
    clearLabel = 'Clear',
    countLabel = 'selected',
    onGroup,
    className,
    ...rest
  },
  ref,
) {
  const [selected, setSelected] = useState<string[]>([]);
  const resolved = gatherSelectVariants();
  const open = selected.length > 0;
  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <ul className="t-gather-select__grid">
        {items.map((item) => (
          <li key={item.value}>
            <button
              type="button"
              className="t-gather-select__piece"
              aria-pressed={selected.includes(item.value)}
              onClick={() =>
                setSelected((now) =>
                  now.includes(item.value)
                    ? now.filter((value) => value !== item.value)
                    : [...now, item.value],
                )
              }
            >
              {item.icon && (
                <span className="t-gather-select__icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <div
        className="t-gather-select__tray"
        data-open={open ? '' : undefined}
        {...inertWhen(!open)}
      >
        <span role="status">
          <span key={selected.length} className="t-gather-select__count">
            {selected.length}
          </span>{' '}
          {countLabel}
        </span>
        <button
          type="button"
          className="t-button t-gather-select__action"
          data-variant="primary"
          data-size="sm"
          disabled={selected.length < 2}
          onClick={() => {
            onGroup?.(selected);
            setSelected([]);
          }}
        >
          {actionLabel}
        </button>
        <button
          type="button"
          className="t-button t-gather-select__clear"
          data-variant="ghost"
          data-size="sm"
          onClick={() => setSelected([])}
        >
          {clearLabel}
        </button>
      </div>
    </div>
  );
});
