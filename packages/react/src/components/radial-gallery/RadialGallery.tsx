'use client';

import { radialGalleryVariants } from '@tessen-ui/core/contracts/radial-gallery';
import { orbitPoint, shortestTurn, type MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface RadialGalleryProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'children'
> {
  items: MotionItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const RadialGallery = forwardRef<HTMLDivElement, RadialGalleryProps>(function RadialGallery(
  { items, value, defaultValue, onValueChange, className, ...rest },
  ref,
) {
  const [current, setCurrent] = useControllable<string | undefined>(
    value,
    defaultValue ?? items[0]?.value,
    onValueChange as ((next: string | undefined) => void) | undefined,
  );
  const index = items.findIndex((item) => item.value === current);
  const heading = -(Math.max(index, 0) / Math.max(items.length, 1)) * 360;
  // The wheel remembers its angle so it always turns the short way.
  const [turn, setTurn] = useState({ heading, angle: heading });
  if (turn.heading !== heading) {
    setTurn({ heading, angle: shortestTurn(turn.angle, heading) });
  }
  const resolved = radialGalleryVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      role="group"
      className={cx(resolved.class, className)}
    >
      <div
        className="t-radial-gallery__wheel"
        style={{ '--_turn': `${turn.angle}deg` } as CSSProperties}
      >
        {items.map((item, at) => {
          const point = orbitPoint(at, items.length);
          return (
            <button
              key={item.value}
              type="button"
              className="t-radial-gallery__item"
              title={item.label}
              aria-pressed={current === item.value}
              style={{ '--_x': point.x, '--_y': point.y } as CSSProperties}
              onClick={() => setCurrent(item.value)}
            >
              <span aria-hidden="true">{item.icon ?? item.label.charAt(0)}</span>
              <span className="t-radial-gallery__label">{item.label}</span>
            </button>
          );
        })}
      </div>
      <span className="t-radial-gallery__caption" aria-live="polite">
        {items[index]?.label}
      </span>
    </div>
  );
});
