'use client';

import { rollTextVariants } from '@tessen-ui/core/contracts/roll-text';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface RollTextProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  text: string;
}

export const RollText = forwardRef<HTMLSpanElement, RollTextProps>(function RollText(
  { text, className, ...rest },
  ref,
) {
  const resolved = rollTextVariants();
  return (
    <span {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <span className="t-roll-text__text">{text}</span>
      <span aria-hidden="true">
        {[...text].map((letter, index) => (
          <span key={index} className="t-roll-text__letter">
            <span className="t-roll-text__reel" style={{ '--_i': index } as CSSProperties}>
              <span>{letter}</span>
              <span>{letter}</span>
            </span>
          </span>
        ))}
      </span>
    </span>
  );
});
