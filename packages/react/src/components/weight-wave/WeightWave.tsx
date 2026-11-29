'use client';

import { weightWaveVariants } from '@tessen-ui/core/contracts/weight-wave';
import { hasFinePointer, motionAllowed, proximity } from '@tessen-ui/core/motion';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface WeightWaveProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  text: string;
}

const letters = (root: HTMLElement) => root.querySelectorAll<HTMLElement>('.t-weight-wave__letter');

export const WeightWave = forwardRef<HTMLSpanElement, WeightWaveProps>(function WeightWave(
  { text, className, onPointerMove, onPointerLeave, ...rest },
  ref,
) {
  const resolved = weightWaveVariants();
  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        const root = event.currentTarget;
        if (!hasFinePointer() || !motionAllowed(root)) return;
        for (const letter of letters(root)) {
          const box = letter.getBoundingClientRect();
          const near = proximity(Math.abs(box.left + box.width / 2 - event.clientX), 80);
          letter.style.fontWeight = String(Math.round(300 + 500 * near));
        }
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        for (const letter of letters(event.currentTarget)) letter.style.fontWeight = '';
      }}
    >
      <span className="t-weight-wave__text">{text}</span>
      <span aria-hidden="true">
        {[...text].map((letter, index) => (
          <span key={index} className="t-weight-wave__letter">
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
});
