'use client';

import { marqueeVariants, type MarqueeVariantProps } from '@tessen-ui/core/contracts/marquee';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface MarqueeProps
  extends MarqueeVariantProps, Omit<HTMLAttributes<HTMLDivElement>, keyof MarqueeVariantProps> {
  /** Seconds of one full loop. */
  duration?: number;
  pauseLabel?: string;
  playLabel?: string;
}

export const Marquee = forwardRef<HTMLDivElement, MarqueeProps>(function Marquee(
  {
    direction,
    duration = 20,
    pauseLabel = 'Pause',
    playLabel = 'Play',
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const [paused, setPaused] = useState(false);
  const resolved = marqueeVariants({ direction });
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-paused={paused ? '' : undefined}
      style={{ ...style, '--_time': `${duration}s` } as CSSProperties}
    >
      <div className="t-marquee__viewport">
        <div className="t-marquee__track">
          <div className="t-marquee__group">{children}</div>
          <div className="t-marquee__group" aria-hidden="true" {...inertWhen(true)}>
            {children}
          </div>
        </div>
      </div>
      <button type="button" className="t-marquee__toggle" onClick={() => setPaused(!paused)}>
        {paused ? playLabel : pauseLabel}
      </button>
    </div>
  );
});
