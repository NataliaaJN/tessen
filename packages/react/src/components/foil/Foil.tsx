'use client';

import { foilVariants } from '@tessen-ui/core/contracts/foil';
import { hasFinePointer, motionAllowed, pointerOffset } from '@tessen-ui/core/motion';
import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export type FoilProps = HTMLAttributes<HTMLDivElement>;

export const Foil = forwardRef<HTMLDivElement, FoilProps>(function Foil(
  { className, children, onPointerMove, onPointerLeave, ...rest },
  ref,
) {
  const shine = useRef<HTMLSpanElement>(null);
  const resolved = foilVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        const el = event.currentTarget;
        if (!shine.current || !hasFinePointer() || !motionAllowed(el)) return;
        const rect = el.getBoundingClientRect();
        const { dx, dy } = pointerOffset(rect, event.clientX, event.clientY);
        shine.current.style.translate = `${dx * 18}% ${dy * 18}%`;
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (shine.current) shine.current.style.translate = '';
      }}
    >
      <span ref={shine} className="t-foil__shine" aria-hidden="true" />
      {children}
    </div>
  );
});
