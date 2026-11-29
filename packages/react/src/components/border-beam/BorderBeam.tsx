'use client';

import { borderBeamVariants } from '@tessen-ui/core/contracts/border-beam';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export type BorderBeamProps = HTMLAttributes<HTMLDivElement>;

export const BorderBeam = forwardRef<HTMLDivElement, BorderBeamProps>(function BorderBeam(
  { className, ...rest },
  ref,
) {
  const resolved = borderBeamVariants();
  return <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)} />;
});
