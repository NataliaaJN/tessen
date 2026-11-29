'use client';

import {
  spotlightCardVariants,
  type SpotlightCardVariantProps,
} from '@tessen-ui/core/contracts/spotlight-card';
import { hasFinePointer, motionAllowed, pointerOffset, TILT_DEGREES } from '@tessen-ui/core/motion';
import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface SpotlightCardProps
  extends
    SpotlightCardVariantProps,
    Omit<HTMLAttributes<HTMLDivElement>, keyof SpotlightCardVariantProps> {}

export const SpotlightCard = forwardRef<HTMLDivElement, SpotlightCardProps>(function SpotlightCard(
  { tilt, className, children, onPointerMove, onPointerLeave, ...rest },
  ref,
) {
  const light = useRef<HTMLSpanElement>(null);
  const resolved = spotlightCardVariants({ tilt });
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      // Written straight to the elements: state would re-render on every pointer move.
      onPointerMove={(event) => {
        onPointerMove?.(event);
        const el = event.currentTarget;
        if (!light.current || !hasFinePointer()) return;
        const rect = el.getBoundingClientRect();
        const { x, y, dx, dy } = pointerOffset(rect, event.clientX, event.clientY);
        light.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (tilt && motionAllowed(el))
          el.style.transform = `perspective(60rem) rotateX(${-dy * TILT_DEGREES}deg) rotateY(${dx * TILT_DEGREES}deg)`;
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        event.currentTarget.style.transform = '';
      }}
    >
      <span ref={light} className="t-spotlight-card__light" aria-hidden="true" />
      {children}
    </div>
  );
});
