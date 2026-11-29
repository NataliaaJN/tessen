'use client';

import { textRepelVariants } from '@tessen-ui/core/contracts/text-repel';
import { hasFinePointer, motionAllowed, repel } from '@tessen-ui/core/motion';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface TextRepelProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  text: string;
  /** Furthest a letter travels, in px. */
  strength?: number;
}

const letters = (root: HTMLElement) => root.querySelectorAll<HTMLElement>('.t-text-repel__letter');

export const TextRepel = forwardRef<HTMLSpanElement, TextRepelProps>(function TextRepel(
  { text, strength = 18, className, onPointerMove, onPointerLeave, ...rest },
  ref,
) {
  const resolved = textRepelVariants();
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
        const box = root.getBoundingClientRect();
        for (const letter of letters(root)) {
          const dx = box.left + letter.offsetLeft + letter.offsetWidth / 2 - event.clientX;
          const dy = box.top + letter.offsetTop + letter.offsetHeight / 2 - event.clientY;
          const to = repel(dx, dy, 70, strength);
          letter.style.translate = `${to.x}px ${to.y}px`;
        }
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        for (const letter of letters(event.currentTarget)) letter.style.translate = '';
      }}
    >
      <span className="t-text-repel__text">{text}</span>
      <span aria-hidden="true">
        {[...text].map((letter, index) => (
          <span key={index} className="t-text-repel__letter">
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
});
