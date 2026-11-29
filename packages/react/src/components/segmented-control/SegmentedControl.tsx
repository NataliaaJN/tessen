'use client';

import {
  segmentedControlVariants,
  type SegmentedControlVariantProps,
} from '@tessen-ui/core/contracts/segmented-control';
import {
  createContext,
  forwardRef,
  useContext,
  useId,
  type HTMLAttributes,
  type LabelHTMLAttributes,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

interface SegmentedContextValue {
  name: string;
  value: string | undefined;
  disabled: boolean;
  select: (next: string) => void;
}

const SegmentedContext = createContext<SegmentedContextValue | null>(null);

export interface SegmentedControlProps
  extends
    SegmentedControlVariantProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: string;
  /** Initial value when `value` is not used. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shared `name` of the radios (form participation). Generated when omitted. */
  name?: string;
  disabled?: boolean;
}

export const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(
  function SegmentedControl(
    { value, defaultValue, onValueChange, name, size, block, disabled = false, className, ...rest },
    ref,
  ) {
    const id = useId();
    const [current, setCurrent] = useControllable<string | undefined>(
      value,
      defaultValue,
      onValueChange as ((next: string | undefined) => void) | undefined,
    );
    const resolved = segmentedControlVariants({ size, block });
    return (
      <SegmentedContext.Provider
        value={{ name: name ?? `t-segmented-${id}`, value: current, disabled, select: setCurrent }}
      >
        <div
          {...rest}
          {...resolved.attrs}
          ref={ref}
          role="radiogroup"
          className={cx(resolved.class, className)}
        />
      </SegmentedContext.Provider>
    );
  },
);

export interface SegmentedControlItemProps extends LabelHTMLAttributes<HTMLLabelElement> {
  value: string;
  disabled?: boolean;
}

export const SegmentedControlItem = forwardRef<HTMLLabelElement, SegmentedControlItemProps>(
  function SegmentedControlItem({ value, disabled, className, children, ...rest }, ref) {
    const group = useContext(SegmentedContext);
    if (!group) throw new Error('SegmentedControlItem must be inside SegmentedControl');
    return (
      <label {...rest} ref={ref} className={cx('t-segmented__item', className)}>
        <input
          className="t-segmented__input"
          type="radio"
          name={group.name}
          value={value}
          checked={group.value === value}
          disabled={disabled || group.disabled}
          onChange={() => group.select(value)}
        />
        <span className="t-segmented__label">{children}</span>
      </label>
    );
  },
);
