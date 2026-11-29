'use client';

import { scrambleTextVariants } from '@tessen-ui/core/contracts/scramble-text';
import { hasFinePointer, motionAllowed, scrambleFrame, tween } from '@tessen-ui/core/motion';
import { forwardRef, useCallback, useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useReveal } from '../../internal/use-reveal.ts';

export interface ScrambleTextProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  text: string;
  /** Milliseconds to settle. */
  duration?: number;
}

export const ScrambleText = forwardRef<HTMLSpanElement, ScrambleTextProps>(function ScrambleText(
  { text, duration = 900, className, onPointerEnter, ...rest },
  ref,
) {
  const own = useRef<HTMLSpanElement>(null);
  const state = useReveal(own, false);
  const [noise, setNoise] = useState<string>();
  const cancel = useRef<() => void>(undefined);
  const resolved = scrambleTextVariants();

  const play = useCallback(() => {
    cancel.current?.();
    const el = own.current;
    if (!el || !motionAllowed(el)) return;
    cancel.current = tween(duration, (progress) =>
      setNoise(progress < 1 ? scrambleFrame(text, progress) : undefined),
    );
  }, [text, duration]);

  useEffect(() => {
    if (state === 'shown') play();
    return () => cancel.current?.();
  }, [state, play]);

  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      className={cx(resolved.class, className)}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (hasFinePointer()) play();
      }}
    >
      <span className="t-scramble-text__text">{text}</span>
      <span className="t-scramble-text__glyphs" aria-hidden="true">
        {noise ?? text}
      </span>
    </span>
  );
});
