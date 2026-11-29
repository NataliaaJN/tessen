'use client';

import { countUpVariants } from '@tessen-ui/core/contracts/count-up';
import { countUpValue, formatCount, motionAllowed } from '@tessen-ui/core/motion';
import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface CountUpProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number;
  /** Where the first count starts. */
  from?: number;
  /** Milliseconds of a count. */
  duration?: number;
  /** Fraction digits. */
  decimals?: number;
  /** BCP 47 locale of the formatting. Set it when the page is server rendered. */
  locale?: string;
}

export const CountUp = forwardRef<HTMLSpanElement, CountUpProps>(function CountUp(
  { value, from = 0, duration = 900, decimals = 0, locale, className, ...rest },
  ref,
) {
  const own = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const [visible, setVisible] = useState(false);
  /** What is on screen, so a new value counts on from there and never jumps. */
  const current = useRef(from);
  const resolved = countUpVariants();

  useIsoLayoutEffect(() => {
    const el = own.current;
    if (!el || typeof IntersectionObserver !== 'function' || !motionAllowed(el)) {
      current.current = value;
      setVisible(true);
      return;
    }
    setShown(current.current);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      setVisible(true);
    });
    observer.observe(el);
    return () => observer.disconnect();
    // Mount only: later values are handled by the effect below.
  }, []);

  useEffect(() => {
    if (!visible) return;
    const el = own.current;
    const show = (next: number) => {
      current.current = next;
      setShown(next);
    };
    if (!el || !motionAllowed(el)) {
      show(value);
      return;
    }
    const start = current.current;
    let startedAt: number | undefined;
    let frame = requestAnimationFrame(function tick(now) {
      startedAt ??= now;
      const progress = duration > 0 ? (now - startedAt) / duration : 1;
      show(countUpValue(start, value, progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value, visible, duration]);

  return (
    <span
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      className={cx(resolved.class, className)}
    >
      <span className="t-count-up__value">{formatCount(value, locale, decimals)}</span>
      <span className="t-count-up__ticker" aria-hidden="true">
        {formatCount(shown, locale, decimals)}
      </span>
    </span>
  );
});
