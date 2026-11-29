'use client';

import { orbitMenuVariants } from '@tessen-ui/core/contracts/orbit-menu';
import { orbitSide, type MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';

export interface OrbitMenuProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onSelect'
> {
  items: MotionItem[];
  /** Accessible name of the central button. */
  label?: string;
  defaultOpen?: boolean;
  onSelect?: (value: string) => void;
}

export const OrbitMenu = forwardRef<HTMLDivElement, OrbitMenuProps>(function OrbitMenu(
  { items, label = 'Actions', defaultOpen = false, onSelect, className, onKeyDown, ...rest },
  ref,
) {
  const [open, setOpen] = useState(defaultOpen);
  const trigger = useRef<HTMLButtonElement>(null);
  const resolved = orbitMenuVariants();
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
      <button
        ref={trigger}
        type="button"
        className="t-orbit-menu__trigger"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden="true">+</span>
      </button>
      {items.map((item, index) => {
        return (
          <button
            key={item.value}
            type="button"
            className="t-orbit-menu__item"
            data-side={orbitSide(index, items.length)}
            title={item.label}
            {...closed}
            style={
              {
                '--_i': index,
                '--_angle': `${(index * 360) / items.length - 90}deg`,
              } as CSSProperties
            }
            onClick={() => {
              onSelect?.(item.value);
              close();
            }}
          >
            <span aria-hidden="true">{item.icon ?? item.label.charAt(0)}</span>
            <span className="t-orbit-menu__label">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
});
