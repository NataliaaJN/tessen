'use client';

import { coverflowVariants } from '@tessen-ui/core/contracts/coverflow';
import {
  ringOffset,
  swipeStep,
  holdSwipe,
  wrapIndex,
  type GalleryItem,
} from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface CoverflowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: GalleryItem[];
  /** Accessible name of the carousel. */
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  onValueChange?: (value: string) => void;
}

export const Coverflow = forwardRef<HTMLDivElement, CoverflowProps>(function Coverflow(
  {
    items,
    label = 'Carousel',
    previousLabel = 'Previous slide',
    nextLabel = 'Next slide',
    onValueChange,
    className,
    ...rest
  },
  ref,
) {
  const [active, setActive] = useState(0);
  const press = useRef<{ x: number; at: number }>(undefined);
  const resolved = coverflowVariants();
  const go = (index: number) => {
    const next = wrapIndex(index, 0, items.length);
    const item = items[next];
    if (next === active || !item) return;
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
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') go(active - 1);
        if (event.key === 'ArrowRight') go(active + 1);
      }}
    >
      <ul
        className="t-coverflow__stage"
        onPointerDown={(event) => {
          press.current = { x: event.clientX, at: event.timeStamp };
        }}
        onPointerMove={(event) => {
          const start = press.current;
          if (start) holdSwipe(event.currentTarget, event.clientX - start.x, event.pointerId);
        }}
        onPointerUp={(event) => {
          const start = press.current;
          press.current = undefined;
          if (!start) return;
          const step = swipeStep(event.clientX - start.x, event.timeStamp - start.at);
          if (step) go(active + step);
        }}
      >
        {items.map((item, index) => {
          const offset = ringOffset(index, active, items.length);
          return (
            <li
              key={item.value}
              className="t-coverflow__slide"
              data-far={Math.abs(offset) > 2 ? '' : undefined}
              style={
                {
                  '--_i': index,
                  '--_offset': offset,
                  '--_side': Math.sign(offset),
                  '--_depth': Math.abs(offset),
                } as CSSProperties
              }
            >
              <button
                type="button"
                className="t-coverflow__card"
                aria-current={offset === 0 ? 'true' : undefined}
                tabIndex={Math.abs(offset) > 1 ? -1 : 0}
                onClick={() => go(index)}
              >
                <span className="t-coverflow__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="t-coverflow__title">{item.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="t-coverflow__controls">
        <button
          type="button"
          className="t-coverflow__arrow t-coverflow__previous"
          aria-label={previousLabel}
          onClick={() => go(active - 1)}
        >
          ‹
        </button>
        <span className="t-coverflow__caption" aria-live="polite">
          {items[active]?.description ?? items[active]?.title}
        </span>
        <button
          type="button"
          className="t-coverflow__arrow t-coverflow__next"
          aria-label={nextLabel}
          onClick={() => go(active + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
});
