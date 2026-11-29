'use client';

import { textSwapVariants } from '@tessen-ui/core/contracts/text-swap';
import { every, motionAllowed } from '@tessen-ui/core/motion';
import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';

export interface TextSwapProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The words shown one at a time. */
  words: string[];
  /** Milliseconds each word stays. */
  interval?: number;
  /** Stops on the current word. */
  paused?: boolean;
}

export const TextSwap = forwardRef<HTMLSpanElement, TextSwapProps>(function TextSwap(
  { words, interval = 2400, paused = false, className, onPointerEnter, onPointerLeave, ...rest },
  ref,
) {
  const own = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const count = words.length;
  const resolved = textSwapVariants();

  useEffect(() => {
    const el = own.current;
    if (paused || held || count < 2 || !el || !motionAllowed(el)) return;
    return every(interval, () => setActive((index) => (index + 1) % count));
  }, [paused, held, count, interval]);

  const stateOf = (index: number) => {
    if (index === active % count) return 'active';
    return index === (active - 1 + count) % count ? 'past' : 'next';
  };

  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      className={cx(resolved.class, className)}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        setHeld(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        setHeld(false);
      }}
    >
      <span className="t-text-swap__text">{words.join(', ')}</span>
      {words.map((word, index) => (
        <span
          key={index}
          className="t-text-swap__word"
          aria-hidden="true"
          data-state={stateOf(index)}
        >
          {word}
        </span>
      ))}
    </span>
  );
});
