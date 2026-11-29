'use client';

import { magneticVariants } from '@tessen-ui/core/contracts/magnetic';
import { hasFinePointer, motionAllowed, pointerOffset } from '@tessen-ui/core/motion';
import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface MagneticProps extends HTMLAttributes<HTMLSpanElement> {
  /** Furthest the content travels, in px. */
  strength?: number;
}

export const Magnetic = forwardRef<HTMLSpanElement, MagneticProps>(function Magnetic(
  { strength = 10, className, children, onPointerMove, onPointerLeave, ...rest },
  ref,
) {
  const content = useRef<HTMLSpanElement>(null);
  const resolved = magneticVariants();
  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        const el = event.currentTarget;
        if (!content.current || !hasFinePointer() || !motionAllowed(el)) return;
        const rect = el.getBoundingClientRect();
        const { dx, dy } = pointerOffset(rect, event.clientX, event.clientY);
        content.current.style.translate = `${dx * strength}px ${dy * strength}px`;
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (content.current) content.current.style.translate = '';
      }}
    >
      <span ref={content} className="t-magnetic__content">
        {children}
      </span>
    </span>
  );
});
