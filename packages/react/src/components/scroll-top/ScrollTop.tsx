'use client';

import {
  scrollTopVariants,
  type ScrollTopVariantProps,
} from '@tessen-ui/core/contracts/scroll-top';
import { forwardRef, useEffect, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface ScrollTopProps extends ScrollTopVariantProps, HTMLAttributes<HTMLDivElement> {
  /** Distance scrolled, in pixels, before the button shows. */
  threshold?: number;
  /** CSS selector of the scrolling element. Omit it to watch the page. */
  target?: string;
  /** Accessible name of the button. */
  label?: string;
}

/** A button that returns to the top once the person has scrolled down. */
export const ScrollTop = forwardRef<HTMLDivElement, ScrollTopProps>(function ScrollTop(
  { threshold = 300, target, label = 'Back to top', placement, className, ...rest },
  ref,
) {
  const [visible, setVisible] = useState(false);
  const resolved = scrollTopVariants({ placement });

  useEffect(() => {
    const element = target ? document.querySelector(target) : null;
    if (target && !element) return;
    const source: Element | Window = element ?? window;
    const update = () => setVisible((element ? element.scrollTop : window.scrollY) >= threshold);
    update();
    source.addEventListener('scroll', update, { passive: true });
    return () => source.removeEventListener('scroll', update);
  }, [target, threshold]);

  const goUp = () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const element = target ? document.querySelector(target) : window;
    element?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-visible={visible ? '' : undefined}
    >
      {visible && (
        <button type="button" className="t-scroll-top__button" aria-label={label} onClick={goUp}>
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M8 13V3.5M3.5 8L8 3.5 12.5 8" />
          </svg>
        </button>
      )}
    </div>
  );
});
