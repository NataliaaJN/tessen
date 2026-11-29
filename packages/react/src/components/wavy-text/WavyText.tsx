'use client';

import { wavyTextVariants } from '@tessen-ui/core/contracts/wavy-text';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface WavyTextProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  text: string;
}

export const WavyText = forwardRef<HTMLSpanElement, WavyTextProps>(function WavyText(
  { text, className, ...rest },
  ref,
) {
  const resolved = wavyTextVariants();
  return (
    <span {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <span className="t-wavy-text__text">{text}</span>
      <span aria-hidden="true">
        {[...text].map((letter, index) => (
          <span
            key={index}
            className="t-wavy-text__letter"
            style={{ '--_i': index } as CSSProperties}
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
});
