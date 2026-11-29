'use client';

import { dockVariants } from '@tessen-ui/core/contracts/dock';
import type { MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface DockProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'children'
> {
  items: MotionItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const Dock = forwardRef<HTMLDivElement, DockProps>(function Dock(
  { items, value, defaultValue, onValueChange, className, ...rest },
  ref,
) {
  const [current, setCurrent] = useControllable<string | undefined>(
    value,
    defaultValue,
    onValueChange as ((next: string | undefined) => void) | undefined,
  );
  const resolved = dockVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      role="toolbar"
      className={cx(resolved.class, className)}
    >
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          className="t-dock__item"
          title={item.label}
          aria-pressed={current === item.value}
          onClick={() => setCurrent(item.value)}
        >
          <span aria-hidden="true">{item.icon ?? item.label.charAt(0)}</span>
          <span className="t-dock__label">{item.label}</span>
        </button>
      ))}
    </div>
  );
});
