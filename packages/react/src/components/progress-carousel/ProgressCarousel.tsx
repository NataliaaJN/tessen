'use client';

import { progressCarouselVariants } from '@tessen-ui/core/contracts/progress-carousel';
import { wrapIndex, type GalleryItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface ProgressCarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: GalleryItem[];
  /** Accessible name of the carousel. */
  label?: string;
  pauseLabel?: string;
  playLabel?: string;
  onValueChange?: (value: string) => void;
}

export const ProgressCarousel = forwardRef<HTMLDivElement, ProgressCarouselProps>(
  function ProgressCarousel(
    {
      items,
      label = 'Carousel',
      pauseLabel = 'Pause',
      playLabel = 'Play',
      onValueChange,
      className,
      ...rest
    },
    ref,
  ) {
    const [active, setActive] = useState(0);
    const [stopped, setStopped] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const resolved = progressCarouselVariants();
    const paused = stopped || hovered || focused;
    const go = (index: number) => {
      const next = wrapIndex(index, 0, items.length);
      const item = items[next];
      if (!item) return;
      setActive(next);
      onValueChange?.(item.value);
    };
    return (
      <div
        {...rest}
        {...resolved.attrs}
        ref={ref}
        className={cx(resolved.class, className)}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        data-paused={paused ? '' : undefined}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <ul className="t-progress-carousel__stage" aria-live={paused ? 'polite' : 'off'}>
          {items.map((item, index) => (
            <li
              key={item.value}
              className="t-progress-carousel__slide"
              data-active={index === active ? '' : undefined}
              aria-hidden={index === active ? undefined : true}
              style={{ '--_i': index } as CSSProperties}
            >
              {item.icon && (
                <span className="t-progress-carousel__icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              {item.description && <span>{item.description}</span>}
            </li>
          ))}
        </ul>
        <div className="t-progress-carousel__tabs">
          {items.map((item, index) => (
            <button
              key={item.value}
              type="button"
              className="t-progress-carousel__tab"
              aria-current={index === active ? 'true' : undefined}
              onClick={() => go(index)}
            >
              <span>{item.title}</span>
              <span className="t-progress-carousel__track" aria-hidden="true">
                {index === active && (
                  <span
                    key={active}
                    className="t-progress-carousel__bar"
                    // The end of the bar is the clock: pausing it pauses the rotation.
                    onAnimationEnd={() => go(active + 1)}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="t-button t-progress-carousel__toggle"
          data-variant="ghost"
          data-size="sm"
          onClick={() => setStopped(!stopped)}
        >
          {stopped ? playLabel : pauseLabel}
        </button>
      </div>
    );
  },
);
