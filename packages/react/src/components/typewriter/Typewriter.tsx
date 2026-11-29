'use client';

import { typewriterVariants } from '@tessen-ui/core/contracts/typewriter';
import { motionAllowed, tween } from '@tessen-ui/core/motion';
import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useReveal } from '../../internal/use-reveal.ts';

export interface TypewriterProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  text: string;
  /** Milliseconds per character. */
  speed?: number;
}

export const Typewriter = forwardRef<HTMLSpanElement, TypewriterProps>(function Typewriter(
  { text, speed = 45, className, ...rest },
  ref,
) {
  const own = useRef<HTMLSpanElement>(null);
  const state = useReveal(own, false);
  const [length, setLength] = useState<number>();
  const resolved = typewriterVariants();

  useEffect(() => {
    const el = own.current;
    if (state === undefined || !el || !motionAllowed(el)) {
      setLength(undefined);
      return;
    }
    setLength(0);
    if (state !== 'shown') return;
    return tween(text.length * speed, (progress) => setLength(Math.round(progress * text.length)));
  }, [state, text, speed]);

  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      className={cx(resolved.class, className)}
    >
      <span className="t-typewriter__text">{text}</span>
      <span className="t-typewriter__ghost" aria-hidden="true">
        {text}
      </span>
      <span className="t-typewriter__typed" aria-hidden="true">
        {length === undefined ? text : text.slice(0, length)}
      </span>
    </span>
  );
});
