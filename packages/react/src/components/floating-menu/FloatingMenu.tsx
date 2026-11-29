'use client';

import { floatingMenuVariants } from '@tessen-ui/core/contracts/floating-menu';
import type { MotionItem } from '@tessen-ui/core/motion';
import {
  forwardRef,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface FloatingMenuProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onSelect'
> {
  /** Text of the button that unfolds the menu. */
  label: string;
  items: MotionItem[];
  defaultOpen?: boolean;
  onSelect?: (value: string) => void;
}

export const FloatingMenu = forwardRef<HTMLDivElement, FloatingMenuProps>(function FloatingMenu(
  { label, items, defaultOpen = false, onSelect, className, onKeyDown, ...rest },
  ref,
) {
  const [open, setOpen] = useState(defaultOpen);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useId();
  const resolved = floatingMenuVariants();
  const closed = inertWhen(!open);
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
      <ul id={panel} className="t-floating-menu__panel" {...closed}>
        {items.map((item, index) => (
          <li key={item.value}>
            <button
              type="button"
              className="t-floating-menu__item"
              style={{ '--_i': index } as CSSProperties}
              onClick={() => {
                onSelect?.(item.value);
                close();
              }}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      <button
        ref={trigger}
        type="button"
        className="t-button"
        data-variant="primary"
        data-size="md"
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => setOpen(!open)}
      >
        {label}
      </button>
    </div>
  );
});
