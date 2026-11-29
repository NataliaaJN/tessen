'use client';

import {
  passwordInputVariants,
  type PasswordInputVariantProps,
} from '@tessen-ui/core/contracts/password-input';
import { forwardRef, useState, type CSSProperties, type InputHTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControlState } from '../../internal/field-context.ts';

export interface PasswordInputProps
  extends PasswordInputVariantProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  onValueChange?: (value: string) => void;
  /** Accessible name of the button that shows the text. */
  toggleLabel?: string;
}

/**
 * `className` and `style` style the wrapper; everything else (and the `ref`) is for the input.
 * Set `autoComplete` to `current-password` or `new-password` so password managers can help.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      size,
      invalid,
      disabled,
      readOnly,
      id,
      toggleLabel = 'Show password',
      onValueChange,
      onChange,
      className,
      style,
      ...rest
    },
    ref,
  ) {
    const state = useControlState({
      invalid,
      disabled,
      readOnly,
      id,
      'aria-describedby': rest['aria-describedby'],
    });
    const [visible, setVisible] = useState(false);
    const resolved = passwordInputVariants({ size, invalid: state.invalid });
    return (
      <div
        {...resolved.attrs}
        className={cx(resolved.class, className)}
        style={style as CSSProperties}
      >
        <input
          autoCapitalize="none"
          spellCheck={false}
          {...rest}
          ref={ref}
          id={state.id}
          className="t-password-input__control"
          type={visible ? 'text' : 'password'}
          disabled={state.disabled}
          readOnly={state.readOnly}
          required={state.required || rest.required}
          aria-invalid={state.invalid || undefined}
          aria-describedby={state.describedBy}
          onChange={(event) => {
            onChange?.(event);
            onValueChange?.(event.target.value);
          }}
        />
        <button
          type="button"
          className="t-password-input__toggle"
          aria-label={toggleLabel}
          aria-pressed={visible}
          disabled={state.disabled}
          onClick={() => setVisible(!visible)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
            <circle cx="12" cy="12" r="3" />
            {visible && <path d="M4 4l16 16" />}
          </svg>
        </button>
      </div>
    );
  },
);
