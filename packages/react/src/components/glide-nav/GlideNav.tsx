'use client';

import { glideNavVariants } from '@tessen-ui/core/contracts/glide-nav';
import type { MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useCallback, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface GlideNavProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'children'
> {
  items: MotionItem[];
  value?: string;
  /** Initial value when `value` is not used. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const GlideNav = forwardRef<HTMLDivElement, GlideNavProps>(function GlideNav(
  { items, value, defaultValue, onValueChange, className, ...rest },
  ref,
) {
  const [current, setCurrent] = useControllable<string | undefined>(
    value,
    defaultValue ?? items[0]?.value,
    onValueChange as ((next: string | undefined) => void) | undefined,
  );
  const list = useRef<HTMLDivElement>(null);
  const [clip, setClip] = useState<string>();
  const [instant, setInstant] = useState(false);
  const resolved = glideNavVariants();

  const measure = useCallback(() => {
    const box = list.current;
    const item = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!box || !item) return;
    const right = box.offsetWidth - item.offsetLeft + box.offsetLeft - item.offsetWidth;
    setClip(
      `inset(0 ${right}px 0 ${item.offsetLeft - box.offsetLeft}px round calc(var(--_radius) - 0.25rem))`,
    );
  }, []);

  useIsoLayoutEffect(measure, [measure, current, items]);
  useIsoLayoutEffect(() => {
    if (typeof ResizeObserver !== 'function' || !list.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(list.current);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      role="group"
      className={cx(resolved.class, className)}
      data-ready={clip ? '' : undefined}
      data-instant={instant ? '' : undefined}
    >
      <div ref={list} className="t-glide-nav__list">
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            className="t-glide-nav__item"
            aria-pressed={current === item.value}
            onClick={(event) => {
              // Keyboard choices happen often and in a row: they move without animation.
              setInstant(event.detail === 0);
              setCurrent(item.value);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="t-glide-nav__overlay" aria-hidden="true" style={{ clipPath: clip }}>
        {items.map((item) => (
          <span key={item.value} className="t-glide-nav__item">
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
});
