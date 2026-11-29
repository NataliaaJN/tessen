'use client';

import { scrollFadeVariants } from '@tessen-ui/core/contracts/scroll-fade';
import { scrollEdges } from '@tessen-ui/core/motion';
import { forwardRef, useCallback, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface ScrollFadeProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name of the scrolling region. */
  label?: string;
}

export const ScrollFade = forwardRef<HTMLDivElement, ScrollFadeProps>(function ScrollFade(
  { label = 'Scrollable content', className, onScroll, ...rest },
  ref,
) {
  const own = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  const resolved = scrollFadeVariants();
  const measure = useCallback(() => {
    if (!own.current) return;
    const next = scrollEdges(own.current);
    setEdges((now) => (now.start === next.start && now.end === next.end ? now : next));
  }, []);

  useIsoLayoutEffect(measure);
  useIsoLayoutEffect(() => {
    if (typeof ResizeObserver !== 'function' || !own.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(own.current);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      role="region"
      tabIndex={0}
      aria-label={label}
      className={cx(resolved.class, className)}
      data-fade-start={edges.start ? '' : undefined}
      data-fade-end={edges.end ? '' : undefined}
      onScroll={(event) => {
        onScroll?.(event);
        measure();
      }}
    />
  );
});
