'use client';

import { pointerTrailVariants } from '@tessen-ui/core/contracts/pointer-trail';
import {
  hasFinePointer,
  motionAllowed,
  pointerOffset,
  type MotionItem,
} from '@tessen-ui/core/motion';
import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface PointerTrailProps extends HTMLAttributes<HTMLDivElement> {
  /** Marks left in turn; their `icon` (or first letter) is drawn. */
  items: MotionItem[];
  /** Pixels between two marks. */
  spacing?: number;
}

export const PointerTrail = forwardRef<HTMLDivElement, PointerTrailProps>(function PointerTrail(
  { items, spacing = 44, className, children, onPointerMove, ...rest },
  ref,
) {
  const layer = useRef<HTMLSpanElement>(null);
  const last = useRef<{ x: number; y: number }>(undefined);
  const next = useRef(0);
  const resolved = pointerTrailVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      // Marks are short lived and many: they are written to the DOM directly, outside rendering.
      onPointerMove={(event) => {
        onPointerMove?.(event);
        const root = event.currentTarget;
        const host = layer.current;
        if (!host || items.length === 0 || !hasFinePointer() || !motionAllowed(root)) return;
        const { x, y } = pointerOffset(root.getBoundingClientRect(), event.clientX, event.clientY);
        const from = last.current;
        if (from && Math.hypot(x - from.x, y - from.y) < spacing) return;
        last.current = { x, y };
        const item = items[next.current++ % items.length]!;
        const mark = host.ownerDocument.createElement('span');
        mark.className = 't-pointer-trail__mark';
        mark.textContent = item.icon ?? item.label.charAt(0);
        mark.style.left = `${x}px`;
        mark.style.top = `${y}px`;
        host.append(mark);
        if (typeof mark.animate !== 'function') {
          mark.remove();
          return;
        }
        mark.animate(
          [
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, offset: 0.2 },
            { opacity: 0, scale: 0.9, translate: '0 1rem' },
          ],
          { duration: 800, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
        ).onfinish = () => mark.remove();
      }}
    >
      {children}
      <span ref={layer} className="t-pointer-trail__layer" aria-hidden="true" />
    </div>
  );
});
