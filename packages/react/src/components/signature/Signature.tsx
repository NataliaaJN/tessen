'use client';

import { signatureVariants, type SignatureVariantProps } from '@tessen-ui/core/contracts/signature';
import { forwardRef, type SVGAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface SignatureProps
  extends SignatureVariantProps, Omit<SVGAttributes<SVGSVGElement>, 'children' | 'path'> {
  /** `d` of the line to draw. */
  path: string;
  /** Accessible name of the drawing. */
  label: string;
}

export const Signature = forwardRef<SVGSVGElement, SignatureProps>(function Signature(
  { path, label, loop, viewBox = '0 0 200 60', className, ...rest },
  ref,
) {
  const resolved = signatureVariants({ loop });
  return (
    <svg
      width="200"
      {...rest}
      {...resolved.attrs}
      ref={ref}
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={cx(resolved.class, className)}
    >
      <path className="t-signature__path" d={path} pathLength={1} />
    </svg>
  );
});
