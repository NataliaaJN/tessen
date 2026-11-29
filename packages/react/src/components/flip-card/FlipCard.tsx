'use client';

import { flipCardVariants, type FlipCardVariantProps } from '@tessen-ui/core/contracts/flip-card';
import { forwardRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface FlipCardProps
  extends
    FlipCardVariantProps,
    Omit<HTMLAttributes<HTMLDivElement>, keyof FlipCardVariantProps | 'children'> {
  front: ReactNode;
  back: ReactNode;
  defaultFlipped?: boolean;
  /** Text of the button that turns the card. */
  flipLabel?: string;
}

const faceHidden = (on: boolean) => ({ ...inertWhen(on), 'aria-hidden': on ? true : undefined });

export const FlipCard = forwardRef<HTMLDivElement, FlipCardProps>(function FlipCard(
  { axis, front, back, defaultFlipped = false, flipLabel = 'Flip card', className, ...rest },
  ref,
) {
  const [flipped, setFlipped] = useState(defaultFlipped);
  const resolved = flipCardVariants({ axis });
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-flipped={flipped ? '' : undefined}
    >
      <div className="t-flip-card__inner">
        <div className="t-flip-card__face" data-face="front" {...faceHidden(flipped)}>
          {front}
        </div>
        <div className="t-flip-card__face" data-face="back" {...faceHidden(!flipped)}>
          {back}
        </div>
      </div>
      <button
        type="button"
        className="t-button"
        data-variant="outline"
        data-size="sm"
        aria-pressed={flipped}
        onClick={() => setFlipped(!flipped)}
      >
        {flipLabel}
      </button>
    </div>
  );
});
