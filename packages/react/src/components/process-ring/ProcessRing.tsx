'use client';

import { processRingVariants } from '@tessen-ui/core/contracts/process-ring';
import { orbitPoint, type MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface ProcessRingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The stages, in order. */
  items: MotionItem[];
  actionLabel?: string;
  resetLabel?: string;
  doneLabel?: string;
  /** How many stages are complete. */
  onProgressChange?: (completed: number) => void;
}

export const ProcessRing = forwardRef<HTMLDivElement, ProcessRingProps>(function ProcessRing(
  {
    items,
    actionLabel = 'Complete',
    resetLabel = 'Start again',
    doneLabel = 'All done',
    onProgressChange,
    className,
    ...rest
  },
  ref,
) {
  const [done, setDone] = useState(0);
  const resolved = processRingVariants();
  const current = items[done];
  const go = (next: number) => {
    setDone(next);
    onProgressChange?.(next);
  };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-complete={current ? undefined : ''}
      style={{ '--_share': items.length ? done / items.length : 0, ...rest.style } as CSSProperties}
    >
      <div className="t-process-ring__orbit">
        <svg className="t-process-ring__track" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="44" />
          <circle className="t-process-ring__arc" cx="50" cy="50" r="44" pathLength={100} />
        </svg>
        <ol className="t-process-ring__stages">
          {items.map((item, index) => {
            const point = orbitPoint(index, items.length);
            return (
              <li
                key={item.value}
                className="t-process-ring__stage"
                data-state={index < done ? 'done' : index === done ? 'current' : 'waiting'}
                aria-current={index === done ? 'step' : undefined}
                style={{ '--_x': point.x, '--_y': point.y } as CSSProperties}
              >
                <span aria-hidden="true">{index < done ? '✓' : (item.icon ?? index + 1)}</span>
                <span className="t-visually-hidden">{item.label}</span>
              </li>
            );
          })}
        </ol>
        <div className="t-process-ring__center" aria-live="polite">
          <span key={done} className="t-process-ring__now">
            <span className="t-process-ring__number">
              {current ? String(done + 1).padStart(2, '0') : '✓'}
            </span>
            <span>{current ? current.label : doneLabel}</span>
          </span>
        </div>
      </div>
      <button
        type="button"
        className="t-button t-process-ring__action"
        data-variant="secondary"
        data-size="sm"
        onClick={() => go(current ? done + 1 : 0)}
      >
        {current ? `${actionLabel}: ${current.label}` : resetLabel}
      </button>
    </div>
  );
});
