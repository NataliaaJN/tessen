'use client';

import { burstVariants } from '@tessen-ui/core/contracts/burst';
import { burstParticles, motionAllowed } from '@tessen-ui/core/motion';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface BurstProps extends HTMLAttributes<HTMLSpanElement> {
  /** Number of particles. */
  count?: number;
}

export const Burst = forwardRef<HTMLSpanElement, BurstProps>(function Burst(
  { count = 10, className, children, onClick, ...rest },
  ref,
) {
  const particles = burstParticles(count);
  const resolved = burstVariants();
  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      onClick={(event) => {
        onClick?.(event);
        const el = event.currentTarget;
        if (!motionAllowed(el)) return;
        el.querySelectorAll<HTMLElement>('.t-burst__particle').forEach((dot, index) => {
          const to = particles[index];
          if (!to || typeof dot.animate !== 'function') return;
          dot.animate(
            [
              { opacity: 1, translate: '0 0', scale: 1 },
              { opacity: 0, translate: `${to.x}px ${to.y}px`, scale: 0.4 },
            ],
            { duration: 650, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
          );
        });
      }}
    >
      {children}
      {particles.map((_, index) => (
        <span key={index} className="t-burst__particle" aria-hidden="true" />
      ))}
    </span>
  );
});
