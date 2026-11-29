'use client';

import { crossingListVariants } from '@tessen-ui/core/contracts/crossing-list';
import { travelPlay, travelSnapshot, type MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface CrossingListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: MotionItem[];
  todoLabel?: string;
  doneLabel?: string;
  /** The values now on the done side. */
  onValueChange?: (done: string[]) => void;
}

export const CrossingList = forwardRef<HTMLDivElement, CrossingListProps>(function CrossingList(
  { items, todoLabel = 'To do', doneLabel = 'Done', onValueChange, className, ...rest },
  ref,
) {
  const root = useRef<HTMLDivElement>(null);
  const before = useRef<ReturnType<typeof travelSnapshot>>(undefined);
  const crossed = useRef<string>(undefined);
  const [done, setDone] = useState<string[]>([]);
  const resolved = crossingListVariants();

  useIsoLayoutEffect(() => {
    if (!before.current || !root.current) return;
    root.current
      .querySelector<HTMLElement>(`[data-travel="${crossed.current}"]`)
      ?.focus({ preventScroll: true });
    travelPlay(root.current, before.current);
    before.current = undefined;
  }, [done]);

  const cross = (value: string) => {
    before.current = travelSnapshot(root.current);
    crossed.current = value;
    const next = done.includes(value) ? done.filter((entry) => entry !== value) : [...done, value];
    setDone(next);
    onValueChange?.(next);
  };

  const column = (title: string, finished: boolean) => {
    const list = items.filter((item) => done.includes(item.value) === finished);
    return (
      <div className="t-crossing-list__column" data-done={finished ? '' : undefined}>
        <span className="t-crossing-list__heading">
          {title}
          <span key={list.length} className="t-crossing-list__count">
            {list.length}
          </span>
        </span>
        <ul className="t-crossing-list__list" aria-label={title}>
          {list.map((item) => (
            <li key={item.value}>
              <button
                type="button"
                className="t-crossing-list__item"
                data-travel={item.value}
                onClick={() => cross(item.value)}
              >
                <span aria-hidden="true">{finished ? '✓' : (item.icon ?? '○')}</span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, root)}
      className={cx(resolved.class, className)}
    >
      {column(todoLabel, false)}
      {column(doneLabel, true)}
    </div>
  );
});
