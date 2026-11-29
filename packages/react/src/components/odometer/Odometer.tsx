'use client';

import { odometerVariants } from '@tessen-ui/core/contracts/odometer';
import { formatCount } from '@tessen-ui/core/motion';
import { forwardRef, useRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useReveal } from '../../internal/use-reveal.ts';

export interface OdometerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number;
  /** Fraction digits. */
  decimals?: number;
  /** BCP 47 locale of the formatting. */
  locale?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const Odometer = forwardRef<HTMLSpanElement, OdometerProps>(function Odometer(
  { value, decimals = 0, locale, className, ...rest },
  ref,
) {
  const own = useRef<HTMLSpanElement>(null);
  const state = useReveal(own, false);
  const text = formatCount(value, locale, decimals);
  const resolved = odometerVariants();
  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      className={cx(resolved.class, className)}
    >
      <span className="t-odometer__value">{text}</span>
      <span className="t-odometer__digits" aria-hidden="true">
        {[...text].map((char, index, all) => {
          // Keyed from the right, so units stay units when the number gains a digit.
          const place = all.length - index;
          if (!/\d/.test(char)) return <span key={place}>{char}</span>;
          const style = {
            '--_digit': state === 'hidden' ? 0 : Number(char),
            '--_place': place,
          } as CSSProperties;
          return (
            <span key={place} className="t-odometer__slot">
              <span className="t-odometer__reel" style={style}>
                {DIGITS.map((digit) => (
                  <span key={digit}>{digit}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
});
