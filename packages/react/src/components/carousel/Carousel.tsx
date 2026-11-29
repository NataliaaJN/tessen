'use client';

import { carouselVariants } from '@tessen-ui/core/contracts/carousel';
import {
  motionAllowed,
  nearestSlide,
  settle,
  slideLeft,
  type GalleryItem,
} from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface CarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: GalleryItem[];
  /** Accessible name of the carousel. */
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  onValueChange?: (value: string) => void;
}

export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(function Carousel(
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
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const resolved = carouselVariants();
  const [whenStill] = useState(() => settle());

  const mark = (index: number) => {
    const item = items[index];
    if (index === active || !item) return;
    setActive(index);
    onValueChange?.(item.value);
  };
  const go = (index: number) => {
    const box = list.current;
    if (!box || !items[index]) return;
    mark(index);
    const behavior = motionAllowed(box) ? 'smooth' : 'auto';
    box.scrollTo?.({ left: slideLeft(box, index), behavior });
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
    >
      <ul
        ref={list}
        className="t-carousel__list"
        tabIndex={0}
        // Dragging or swiping scrolls natively; once still, the dots catch up.
        onScroll={(event) => {
          const box = event.currentTarget;
          whenStill(() => mark(nearestSlide(box)));
        }}
      >
        {items.map((item, index) => (
          <li
            key={item.value}
            className="t-carousel__slide"
            data-active={index === active ? '' : undefined}
            style={{ '--_i': index } as CSSProperties}
          >
            {item.icon && (
              <span className="t-carousel__icon" aria-hidden="true">
                {item.icon}
              </span>
            )}
            <span className="t-carousel__title">{item.title}</span>
            {item.description && <span>{item.description}</span>}
          </li>
        ))}
      </ul>
      <div className="t-carousel__controls">
        <button
          type="button"
          className="t-carousel__arrow t-carousel__previous"
          aria-label={previousLabel}
          disabled={active === 0}
          onClick={() => go(active - 1)}
        >
          ‹
        </button>
        {items.map((item, index) => (
          <button
            key={item.value}
            type="button"
            className="t-carousel__dot"
            aria-label={item.title}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => go(index)}
          />
        ))}
        <button
          type="button"
          className="t-carousel__arrow t-carousel__next"
          aria-label={nextLabel}
          disabled={active >= items.length - 1}
          onClick={() => go(active + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
});
