import { fieldsetVariants, type FieldsetVariantProps } from '@tessen-ui/core/contracts/fieldset';
import { forwardRef, type FieldsetHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/cx.ts';

export interface FieldsetProps
  extends FieldsetVariantProps, FieldsetHTMLAttributes<HTMLFieldSetElement> {
  /** Names the group. */
  legend: ReactNode;
}

/** A native fieldset: related controls under one name, disabled together. */
export const Fieldset = forwardRef<HTMLFieldSetElement, FieldsetProps>(function Fieldset(
  { legend, variant, className, children, ...rest },
  ref,
) {
  const resolved = fieldsetVariants({ variant });
  return (
    <fieldset {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <legend className="t-fieldset__legend">{legend}</legend>
      {children}
    </fieldset>
  );
});
