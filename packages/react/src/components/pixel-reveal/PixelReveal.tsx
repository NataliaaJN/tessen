'use client';

import { pixelRevealVariants } from '@tessen-ui/core/contracts/pixel-reveal';
import { scatter } from '@tessen-ui/core/motion';
import { forwardRef, useRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useReveal } from '../../internal/use-reveal.ts';

export type PixelRevealProps = HTMLAttributes<HTMLDivElement>;

const CELLS = scatter(48);

export const PixelReveal = forwardRef<HTMLDivElement, PixelRevealProps>(function PixelReveal(
  { className, children, ...rest },
  ref,
) {
  const own = useRef<HTMLDivElement>(null);
  const state = useReveal(own, false);
  const resolved = pixelRevealVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      data-state={state}
      className={cx(resolved.class, className)}
    >
      <div className="t-pixel-reveal__content">{children}</div>
      <span className="t-pixel-reveal__cover" aria-hidden="true">
        {CELLS.map((rank, index) => (
          <span
            key={index}
            className="t-pixel-reveal__cell"
            style={{ '--_rank': rank } as CSSProperties}
          />
        ))}
      </span>
    </div>
  );
});
