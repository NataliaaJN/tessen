'use client';

import { thumbnailCarouselVariants } from '@tessen-ui/core/contracts/thumbnail-carousel';
import { swipeStep, holdSwipe, type GalleryItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface ThumbnailCarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: GalleryItem[];
  /** Accessible name of the carousel. */
  label?: string;
  onValueChange?: (value: string) => void;
}

export const ThumbnailCarousel = forwardRef<HTMLDivElement, ThumbnailCarouselProps>(
  function ThumbnailCarousel({ items, label = 'Gallery', onValueChange, className, ...rest }, ref) {
    const [active, setActive] = useState(0);
    const press = useRef<{ x: number; at: number }>(undefined);
    const resolved = thumbnailCarouselVariants();
    const go = (index: number) => {
      const item = items[index];
      if (index === active || !item) return;
      setActive(index);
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
        style={{ '--_active': active, '--_count': items.length, ...rest.style } as CSSProperties}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') go(active - 1);
          if (event.key === 'ArrowRight') go(active + 1);
        }}
      >
        <div
          className="t-thumbnail-carousel__stage"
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
          <ul className="t-thumbnail-carousel__track" aria-live="polite">
            {items.map((item, index) => (
              <li
                key={item.value}
                className="t-thumbnail-carousel__slide"
                aria-hidden={index === active ? undefined : true}
                style={{ '--_i': index } as CSSProperties}
              >
                <span className="t-thumbnail-carousel__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="t-thumbnail-carousel__title">{item.title}</span>
                {item.description && <span>{item.description}</span>}
              </li>
            ))}
          </ul>
        </div>
        <div className="t-thumbnail-carousel__thumbs">
          <span className="t-thumbnail-carousel__marker" aria-hidden="true" />
          {items.map((item, index) => (
            <button
              key={item.value}
              type="button"
              className="t-thumbnail-carousel__thumb"
              aria-label={item.title}
              aria-pressed={index === active}
              style={{ '--_i': index } as CSSProperties}
              onClick={() => go(index)}
            >
              <span aria-hidden="true">{item.icon ?? index + 1}</span>
            </button>
          ))}
        </div>
      </div>
    );
  },
);
