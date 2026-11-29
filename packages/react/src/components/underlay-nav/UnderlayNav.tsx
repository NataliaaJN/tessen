'use client';

import { underlayNavVariants } from '@tessen-ui/core/contracts/underlay-nav';
import type { MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface UnderlayNavProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Text of the button that moves the page aside. */
  label: string;
  items: MotionItem[];
  defaultOpen?: boolean;
  onSelect?: (value: string) => void;
}

export const UnderlayNav = forwardRef<HTMLDivElement, UnderlayNavProps>(function UnderlayNav(
  { label, items, defaultOpen = false, onSelect, className, children, onKeyDown, ...rest },
  ref,
) {
  const [open, setOpen] = useState(defaultOpen);
  const trigger = useRef<HTMLButtonElement>(null);
  const resolved = underlayNavVariants();
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-open={open ? '' : undefined}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === 'Escape') close();
      }}
    >
      <nav className="t-underlay-nav__menu" aria-label={label} {...inertWhen(!open)}>
        {items.map((item, index) => (
          <button
            key={item.value}
            type="button"
            className="t-underlay-nav__item"
            style={{ '--_i': index } as CSSProperties}
            onClick={() => {
              onSelect?.(item.value);
              close();
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="t-underlay-nav__page">
        <button
          ref={trigger}
          type="button"
          className="t-button"
          data-variant="outline"
          data-size="sm"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {label}
        </button>
        <div {...inertWhen(open)}>{children}</div>
      </div>
    </div>
  );
});
