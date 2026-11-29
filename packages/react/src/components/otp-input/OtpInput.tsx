'use client';

import {
  otpClean,
  otpErase,
  otpInputVariants,
  otpWrite,
  type OtpInputVariantProps,
  type OtpType,
} from '@tessen-ui/core/contracts/otp-input';
import { forwardRef, useRef, type HTMLAttributes, type KeyboardEvent } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControlState } from '../../internal/field-context.ts';
import { useControllable, useMergedRef } from '../../internal/use-controllable.ts';

export interface OtpInputProps
  extends OtpInputVariantProps, Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: string;
  /** Initial value when `value` is not used. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Runs when every box is filled. */
  onComplete?: (value: string) => void;
  length?: number;
  type?: OtpType;
  /** `name` of the hidden input that carries the code in a form. */
  name?: string;
  mask?: boolean;
  disabled?: boolean;
  /** Accessible name of each box. `{index}` and `{length}` are replaced. */
  boxLabel?: string;
}

/** One box per character. Give the group an accessible name. */
export const OtpInput = forwardRef<HTMLDivElement, OtpInputProps>(function OtpInput(
  {
    value,
    defaultValue = '',
    onValueChange,
    onComplete,
    length = 6,
    type = 'numeric',
    name,
    size,
    mask,
    invalid,
    disabled,
    boxLabel = 'Character {index} of {length}',
    id,
    className,
    ...rest
  },
  ref,
) {
  const state = useControlState({ invalid, disabled, id });
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  const root = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(ref, root);
  const resolved = otpInputVariants({ size, invalid: state.invalid });

  const focusBox = (index: number) =>
    root.current?.querySelectorAll<HTMLInputElement>('.t-otp__box')[index]?.focus();

  const apply = (next: { value: string; focus: number }) => {
    if (next.value !== current) {
      setCurrent(next.value);
      if (next.value.length === length) onComplete?.(next.value);
    }
    focusBox(next.focus);
  };

  function input(index: number, raw: string) {
    let typed = otpClean(raw, type);
    // A box that already had a character receives old + new: keep only the new one.
    const old = current[index];
    if (old && typed.length > 1) typed = typed.replace(old, '');
    if (typed) apply(otpWrite(current, index, typed, length));
    else if (raw === '') apply(otpErase(current, index));
  }

  function keyDown(index: number, event: KeyboardEvent) {
    if (event.key === 'Backspace') apply(otpErase(current, index));
    else if (event.key === 'ArrowLeft') focusBox(index - 1);
    else if (event.key === 'ArrowRight') focusBox(index + 1);
    else return;
    event.preventDefault();
  }

  return (
    <div
      role="group"
      {...rest}
      {...resolved.attrs}
      ref={merged}
      id={state.id}
      className={cx(resolved.class, className)}
    >
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          className="t-otp__box"
          type={mask ? 'password' : 'text'}
          inputMode={type === 'numeric' ? 'numeric' : 'text'}
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={boxLabel
            .replace('{index}', String(index + 1))
            .replace('{length}', String(length))}
          aria-invalid={state.invalid || undefined}
          aria-describedby={state.describedBy}
          disabled={state.disabled}
          value={current[index] ?? ''}
          onFocus={(event) => event.target.select()}
          onChange={(event) => input(index, event.target.value)}
          onKeyDown={(event) => keyDown(index, event)}
          onPaste={(event) => {
            event.preventDefault();
            const text = otpClean(event.clipboardData.getData('text'), type);
            if (text) apply(otpWrite(current, index, text, length));
          }}
        />
      ))}
      {name && <input type="hidden" name={name} value={current} disabled={state.disabled} />}
    </div>
  );
});
