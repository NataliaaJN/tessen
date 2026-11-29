'use client';

import { stageDetailVariants } from '@tessen-ui/core/contracts/stage-detail';
import { expandFrames, motionAllowed, type GalleryItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface StageDetailProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: GalleryItem[];
  closeLabel?: string;
}

export const StageDetail = forwardRef<HTMLDivElement, StageDetailProps>(function StageDetail(
  { items, closeLabel = 'Back', className, ...rest },
  ref,
) {
  const root = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const origin = useRef<HTMLElement>(undefined);
  const [open, setOpen] = useState<number>();
  const resolved = stageDetailVariants();
  const item = open === undefined ? undefined : items[open];

  useIsoLayoutEffect(() => {
    if (open === undefined) {
      origin.current?.focus();
      return;
    }
    const panel = detail.current;
    panel?.querySelector('button')?.focus({ preventScroll: true });
    const card = origin.current;
    if (!root.current || !panel || !card || !panel.animate || !motionAllowed(panel)) return;
    panel.animate(
      expandFrames(root.current.getBoundingClientRect(), card.getBoundingClientRect()),
      { duration: 550, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
  }, [open]);

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, root)}
      className={cx(resolved.class, className)}
      data-focused={item ? '' : undefined}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(undefined);
      }}
    >
      <ul className="t-stage-detail__shelf" {...inertWhen(item !== undefined)}>
        {items.map((entry, index) => (
          <li key={entry.value}>
            <button
              type="button"
              className="t-stage-detail__card"
              aria-expanded={open === index}
              style={{ '--_i': index } as CSSProperties}
              onClick={(event) => {
                origin.current = event.currentTarget;
                setOpen(index);
              }}
            >
              <span className="t-stage-detail__art" aria-hidden="true">
                {entry.icon}
              </span>
              <span>{entry.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {item && (
        <div ref={detail} className="t-stage-detail__detail" role="group" aria-label={item.title}>
          <span className="t-stage-detail__big" aria-hidden="true">
            {item.icon}
          </span>
          <span className="t-stage-detail__title">{item.title}</span>
          {item.description && <p className="t-stage-detail__description">{item.description}</p>}
          <button
            type="button"
            className="t-button t-stage-detail__close"
            data-variant="ghost"
            data-size="sm"
            onClick={() => setOpen(undefined)}
          >
            {closeLabel}
          </button>
        </div>
      )}
    </div>
  );
});
