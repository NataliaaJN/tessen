'use client';

import {
  clampSize,
  splitterKey,
  splitterVariants,
  type SplitterVariantProps,
} from '@tessen-ui/core/contracts/splitter';
import {
  forwardRef,
  useId,
  useRef,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable, useMergedRef } from '../../internal/use-controllable.ts';

export interface SplitterProps
  extends SplitterVariantProps, Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The first pane. */
  start?: ReactNode;
  /** The second pane. */
  end?: ReactNode;
  /** Size of the first pane, in percent. */
  size?: number;
  /** Initial size when `size` is not used. */
  defaultSize?: number;
  onSizeChange?: (size: number) => void;
  min?: number;
  max?: number;
  /** Percent moved by each arrow key press. */
  step?: number;
  handleLabel?: string;
}

/** Two panes with a handle to share the space between them. */
export const Splitter = forwardRef<HTMLDivElement, SplitterProps>(function Splitter(
  {
    start,
    end,
    size,
    defaultSize = 50,
    onSizeChange,
    min = 10,
    max = 90,
    step = 5,
    handleLabel = 'Resize panels',
    orientation = 'horizontal',
    className,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [current, setCurrent] = useControllable(size, defaultSize, onSizeChange);
  const root = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(ref, root);
  const vertical = orientation === 'vertical';
  const value = clampSize(current, min, max);
  const resolved = splitterVariants({ orientation });
  const set = (next: number) => {
    if (next !== value) setCurrent(next);
  };
  const rtl = () => !vertical && !!root.current?.closest('[dir="rtl"]');

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture?.(event.pointerId) || !root.current) return;
    const box = root.current.getBoundingClientRect();
    let ratio = vertical
      ? (event.clientY - box.top) / box.height
      : (event.clientX - box.left) / box.width;
    if (rtl()) ratio = 1 - ratio;
    if (Number.isFinite(ratio)) set(clampSize(ratio * 100, min, max));
  }

  return (
    <div {...rest} {...resolved.attrs} ref={merged} className={cx(resolved.class, className)}>
      <div className="t-splitter__pane" id={`${id}-start`} style={{ flexBasis: `${value}%` }}>
        {start}
      </div>
      <div
        className="t-splitter__handle"
        role="separator"
        tabIndex={0}
        aria-label={handleLabel}
        aria-controls={`${id}-start`}
        aria-orientation={vertical ? 'horizontal' : 'vertical'}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        onPointerDown={(event) => {
          event.preventDefault();
          event.currentTarget.focus();
          event.currentTarget.setPointerCapture?.(event.pointerId);
        }}
        onPointerMove={drag}
        onKeyDown={(event) => {
          let key = event.key;
          if (rtl()) {
            if (key === 'ArrowLeft') key = 'ArrowRight';
            else if (key === 'ArrowRight') key = 'ArrowLeft';
          }
          const next = splitterKey(key, value, { min, max, step }, vertical);
          if (next === undefined) return;
          event.preventDefault();
          set(next);
        }}
      />
      <div className="t-splitter__pane">{end}</div>
    </div>
  );
});
