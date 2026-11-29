'use client';

import { slideshowVariants } from '@tessen-ui/core/contracts/slideshow';
import { wrapIndex, type StackItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface SlideshowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: StackItem[];
  previousLabel?: string;
  nextLabel?: string;
}

export const Slideshow = forwardRef<HTMLDivElement, SlideshowProps>(function Slideshow(
  { items, previousLabel = 'Previous', nextLabel = 'Next', className, ...rest },
  ref,
) {
  const [index, setIndex] = useState(0);
  const resolved = slideshowVariants();
  const go = (step: number) => setIndex((at) => wrapIndex(at, step, items.length));
  const stateOf = (at: number) => {
    if (at === index) return 'active';
    return at === wrapIndex(index, -1, items.length) ? 'past' : 'next';
  };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      role="group"
      aria-roledescription="carousel"
      className={cx(resolved.class, className)}
    >
      <div className="t-slideshow__stage" aria-live="polite">
        {items.map((item, at) => (
          <div
            key={item.value}
            className="t-slideshow__slide"
            data-state={stateOf(at)}
            aria-hidden={at === index ? undefined : true}
          >
            <span className="t-slideshow__title">{item.title}</span>
            {item.description && (
              <span className="t-slideshow__description">{item.description}</span>
            )}
          </div>
        ))}
      </div>
      <div className="t-slideshow__controls">
        <button
          type="button"
          className="t-button"
          data-variant="ghost"
          data-size="sm"
          onClick={() => go(-1)}
        >
          {previousLabel}
        </button>
        <span>
          {index + 1} / {items.length}
        </span>
        <button
          type="button"
          className="t-button"
          data-variant="ghost"
          data-size="sm"
          onClick={() => go(1)}
        >
          {nextLabel}
        </button>
      </div>
    </div>
  );
});
