'use client';

import {
  textRevealVariants,
  type TextRevealVariantProps,
} from '@tessen-ui/core/contracts/text-reveal';
import { splitWords } from '@tessen-ui/core/motion';
import { forwardRef, Fragment, useRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useReveal } from '../../internal/use-reveal.ts';

export interface TextRevealProps
  extends
    TextRevealVariantProps,
    Omit<HTMLAttributes<HTMLSpanElement>, keyof TextRevealVariantProps | 'children'> {
  /** The words to reveal. */
  text: string;
}

export const TextReveal = forwardRef<HTMLSpanElement, TextRevealProps>(function TextReveal(
  { text, effect, className, ...rest },
  ref,
) {
  const own = useRef<HTMLSpanElement>(null);
  const state = useReveal(own, false);
  const resolved = textRevealVariants({ effect });
  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      data-state={state}
      className={cx(resolved.class, className)}
    >
      <span className="t-text-reveal__text">{text}</span>
      <span className="t-text-reveal__words" aria-hidden="true">
        {splitWords(text).map((word, index) => (
          <Fragment key={index}>
            <span className="t-text-reveal__mask">
              <span className="t-text-reveal__word" style={{ '--_i': index } as CSSProperties}>
                {word}
              </span>
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </span>
  );
});
