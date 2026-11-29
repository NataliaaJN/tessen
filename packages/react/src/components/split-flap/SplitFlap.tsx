'use client';

import { splitFlapVariants } from '@tessen-ui/core/contracts/split-flap';
import { every, flapNext, motionAllowed } from '@tessen-ui/core/motion';
import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';

export interface SplitFlapProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  text: string;
  /** Milliseconds per flap. */
  speed?: number;
}

export const SplitFlap = forwardRef<HTMLSpanElement, SplitFlapProps>(function SplitFlap(
  { text, speed = 70, className, ...rest },
  ref,
) {
  const root = useRef<HTMLSpanElement>(null);
  const goal = text.toUpperCase();
  const [shown, setShown] = useState(goal);
  // What the board shows now; the first run starts from a blank board.
  const board = useRef('');
  const resolved = splitFlapVariants();

  useEffect(() => {
    const show = (next: string) => {
      board.current = next;
      setShown(next);
    };
    if (!root.current || !motionAllowed(root.current)) {
      show(goal);
      return;
    }
    const target = [...goal];
    let cells = target.map((_, index) => [...board.current][index] ?? ' ');
    show(cells.join(''));
    const stop = every(speed, () => {
      cells = cells.map((cell, index) => flapNext(cell, target[index] as string));
      show(cells.join(''));
      if (cells.join('') === goal) stop();
    });
    return stop;
  }, [goal, speed]);

  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, root)}
      className={cx(resolved.class, className)}
    >
      <span className="t-visually-hidden">{text}</span>
      <span className="t-split-flap__board" aria-hidden="true">
        {[...shown].map((char, index) => (
          <span key={`${index}-${char}`} className="t-split-flap__cell">
            {char}
          </span>
        ))}
      </span>
    </span>
  );
});
