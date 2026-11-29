'use client';

import {
  holdButtonVariants,
  type HoldButtonVariantProps,
} from '@tessen-ui/core/contracts/hold-button';
import { createHold, type HoldState } from '@tessen-ui/core/motion';
import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
} from 'react';
import { cx } from '../../internal/cx.ts';

export interface HoldButtonProps
  extends
    HoldButtonVariantProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof HoldButtonVariantProps | 'type'> {
  /** Milliseconds the button must be held. */
  duration?: number;
  /** The hold was completed. */
  onConfirm?: () => void;
}

const isHoldKey = (key: string) => key === ' ' || key === 'Enter';

export const HoldButton = forwardRef<HTMLButtonElement, HoldButtonProps>(function HoldButton(
  { tone, size, duration = 1500, onConfirm, onClick, className, style, children, ...rest },
  ref,
) {
  const [state, setState] = useState<HoldState>('idle');
  const latest = useRef({ duration, onConfirm });
  latest.current = { duration, onConfirm };
  const [hold] = useState(() =>
    createHold({
      duration: () => latest.current.duration,
      onState: setState,
      onConfirm: () => latest.current.onConfirm?.(),
    }),
  );
  useEffect(() => () => hold.destroy(), [hold]);
  const resolved = holdButtonVariants({ tone, size });

  return (
    <button
      aria-description="Press and hold to confirm"
      {...rest}
      {...resolved.attrs}
      ref={ref}
      type="button"
      className={cx(resolved.class, className)}
      style={{ ...style, '--_hold': `${duration}ms` } as CSSProperties}
      data-state={state}
      onPointerDown={(event) => {
        if (event.button === 0) hold.press();
      }}
      onPointerUp={() => hold.release()}
      onPointerLeave={() => hold.release()}
      onPointerCancel={() => hold.release()}
      onBlur={() => hold.release()}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key === 'Escape') hold.release();
        if (!isHoldKey(event.key)) return;
        // Stops the native click, which would count as an assistive-technology activation.
        event.preventDefault();
        if (!event.repeat) hold.press();
      }}
      onKeyUp={(event) => {
        if (!isHoldKey(event.key)) return;
        event.preventDefault();
        hold.release();
      }}
      onClick={(event) => {
        onClick?.(event);
        if (event.detail === 0) hold.activate();
      }}
    >
      <span className="t-hold-button__label">{children}</span>
      <span className="t-hold-button__fill" aria-hidden="true">
        {children}
      </span>
    </button>
  );
});
