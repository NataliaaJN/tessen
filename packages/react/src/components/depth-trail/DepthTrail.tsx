'use client';

import { depthTrailVariants } from '@tessen-ui/core/contracts/depth-trail';
import type { GalleryItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface DepthTrailProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The levels, from the first to the deepest. */
  items: GalleryItem[];
  backLabel?: string;
  nextLabel?: string;
  onValueChange?: (value: string) => void;
}

export const DepthTrail = forwardRef<HTMLDivElement, DepthTrailProps>(function DepthTrail(
  { items, backLabel = 'Back', nextLabel = 'Explore', onValueChange, className, ...rest },
  ref,
) {
  const [level, setLevel] = useState(0);
  const resolved = depthTrailVariants();
  const go = (next: number) => {
    const item = items[next];
    if (!item) return;
    setLevel(next);
    onValueChange?.(item.value);
  };
  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <ol className="t-depth-trail__stack">
        {items.map((item, index) => (
          <li
            key={item.value}
            className="t-depth-trail__level"
            data-state={index < level ? 'past' : index === level ? 'current' : 'future'}
            aria-current={index === level ? 'step' : undefined}
            aria-hidden={index === level ? undefined : true}
            style={{ '--_distance': Math.max(level - index, 0) } as CSSProperties}
            onClick={() => index < level && go(index)}
          >
            {item.icon && (
              <span className="t-depth-trail__icon" aria-hidden="true">
                {item.icon}
              </span>
            )}
            <span className="t-depth-trail__title">{item.title}</span>
            {item.description && (
              <span className="t-depth-trail__description">{item.description}</span>
            )}
          </li>
        ))}
      </ol>
      <div className="t-depth-trail__controls">
        <button
          type="button"
          className="t-button t-depth-trail__back"
          data-variant="ghost"
          data-size="sm"
          disabled={level === 0}
          onClick={() => go(level - 1)}
        >
          {backLabel}
        </button>
        <button
          type="button"
          className="t-button t-depth-trail__next"
          data-variant="secondary"
          data-size="sm"
          disabled={level >= items.length - 1}
          onClick={() => go(level + 1)}
        >
          {nextLabel}
        </button>
      </div>
      <span className="t-visually-hidden" aria-live="polite">
        {items[level]?.title}
      </span>
    </div>
  );
});
