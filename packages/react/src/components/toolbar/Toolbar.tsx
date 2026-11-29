'use client';

import {
  TOOLBAR_CONTROLS,
  toolbarKey,
  toolbarVariants,
  type ToolbarVariantProps,
} from '@tessen-ui/core/contracts/toolbar';
import { forwardRef, useEffect, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';

export type ToolbarProps = ToolbarVariantProps & HTMLAttributes<HTMLDivElement>;

/** Groups controls behind a single tab stop; the arrows move between them. Give it a name. */
export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(function Toolbar(
  { orientation = 'horizontal', className, onKeyDown, onFocus, ...rest },
  ref,
) {
  const root = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(ref, root);
  const stop = useRef<HTMLElement | null>(null);
  const resolved = toolbarVariants({ orientation });

  const controls = () =>
    Array.from(root.current?.querySelectorAll<HTMLElement>(TOOLBAR_CONTROLS) ?? []);
  const rove = (target?: HTMLElement) => {
    const all = controls();
    const wanted = target ?? stop.current;
    stop.current = wanted && all.includes(wanted) ? wanted : (all[0] ?? null);
    for (const control of all) control.tabIndex = control === stop.current ? 0 : -1;
  };
  // After every render: the controls may have changed.
  useEffect(() => rove());

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={merged}
      role="toolbar"
      aria-orientation={orientation}
      className={cx(resolved.class, className)}
      onFocus={(event) => {
        onFocus?.(event);
        if (controls().includes(event.target as HTMLElement)) rove(event.target as HTMLElement);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        const target = event.target as HTMLElement;
        // Text fields keep their own arrow keys.
        if (event.defaultPrevented || target.matches('input, textarea, select')) return;
        const all = controls();
        const index = all.indexOf(target);
        if (index < 0) return;
        const next = toolbarKey(event.key, index, all.length, orientation === 'vertical');
        if (next === undefined) return;
        event.preventDefault();
        all[next]?.focus();
        rove(all[next]);
      }}
    />
  );
});

export type ToolbarSeparatorProps = HTMLAttributes<HTMLDivElement>;

export const ToolbarSeparator = forwardRef<HTMLDivElement, ToolbarSeparatorProps>(
  function ToolbarSeparator({ className, ...rest }, ref) {
    return (
      <div {...rest} ref={ref} role="separator" className={cx('t-toolbar__separator', className)} />
    );
  },
);
