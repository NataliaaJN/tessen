'use client';

import {
  timelineItemVariants,
  timelineVariants,
  type TimelineItemVariantProps,
  type TimelineVariantProps,
} from '@tessen-ui/core/contracts/timeline';
import { forwardRef, type LiHTMLAttributes, type OlHTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface TimelineProps extends TimelineVariantProps, OlHTMLAttributes<HTMLOListElement> {}

export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(function Timeline(
  { size, className, ...rest },
  ref,
) {
  const resolved = timelineVariants({ size });
  return <ol {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)} />;
});

export interface TimelineItemProps
  extends TimelineItemVariantProps, Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  title: string;
  /** Date or relative time, as text. */
  time?: string;
}

export const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(function TimelineItem(
  { title, time, tone, className, children, ...rest },
  ref,
) {
  const resolved = timelineItemVariants({ tone });
  return (
    <li {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <span className="t-timeline__marker" aria-hidden="true" />
      <div className="t-timeline__content">
        <div className="t-timeline__header">
          <span className="t-timeline__title">{title}</span>
          {time && <span className="t-timeline__time">{time}</span>}
        </div>
        {children && <div className="t-timeline__body">{children}</div>}
      </div>
    </li>
  );
});
