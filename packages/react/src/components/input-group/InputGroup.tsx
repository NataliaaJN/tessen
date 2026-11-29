import { inputGroupVariants } from '@tessen-ui/core/contracts/input-group';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export type InputGroupProps = HTMLAttributes<HTMLDivElement>;

/** Joins a control with its addons or buttons. Add `role="group"` and a name when it helps. */
export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(function InputGroup(
  { className, ...rest },
  ref,
) {
  const resolved = inputGroupVariants({});
  return <div {...rest} ref={ref} className={cx(resolved.class, className)} />;
});

export type InputGroupAddonProps = HTMLAttributes<HTMLSpanElement>;

/** Fixed text or an icon next to the control. */
export const InputGroupAddon = forwardRef<HTMLSpanElement, InputGroupAddonProps>(
  function InputGroupAddon({ className, ...rest }, ref) {
    return <span {...rest} ref={ref} className={cx('t-input-group__addon', className)} />;
  },
);
