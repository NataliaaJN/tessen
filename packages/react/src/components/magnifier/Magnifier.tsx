'use client';

import { magnifierVariants } from '@tessen-ui/core/contracts/magnifier';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface MagnifierProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name: say that the lens moves with the pointer or the arrow keys. */
  label?: string;
  /** How much the lens enlarges. */
  zoom?: number;
}

const STEPS: Record<string, [number, number]> = {
  ArrowLeft: [-5, 0],
  ArrowRight: [5, 0],
  ArrowUp: [0, -5],
  ArrowDown: [0, 5],
};
const clamp = (value: number) => Math.min(Math.max(value, 0), 100);

export const Magnifier = forwardRef<HTMLDivElement, MagnifierProps>(function Magnifier(
  {
    label = 'Magnifier. Move it with the pointer or the arrow keys',
    zoom = 1.8,
    children,
    className,
    ...rest
  },
  ref,
) {
  // Percentages of the box, so the lens keeps its place when the box resizes.
  const [lens, setLens] = useState({ x: 50, y: 50 });
  const resolved = magnifierVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      role="group"
      aria-label={label}
      tabIndex={0}
      style={
        {
          '--_x': lens.x / 100,
          '--_y': lens.y / 100,
          '--_zoom': zoom,
          ...rest.style,
        } as CSSProperties
      }
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        setLens({
          x: clamp(((event.clientX - box.left) / (box.width || 1)) * 100),
          y: clamp(((event.clientY - box.top) / (box.height || 1)) * 100),
        });
      }}
      onKeyDown={(event) => {
        const step = STEPS[event.key];
        if (!step) return;
        event.preventDefault();
        setLens({ x: clamp(lens.x + step[0]), y: clamp(lens.y + step[1]) });
      }}
    >
      <div className="t-magnifier__base">{children}</div>
      <div className="t-magnifier__lens" aria-hidden="true" {...inertWhen(true)}>
        <div className="t-magnifier__zoom">{children}</div>
      </div>
    </div>
  );
});
