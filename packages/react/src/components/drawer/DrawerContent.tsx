'use client';

import { drawerVariants, type DrawerVariantProps } from '@tessen-ui/core/contracts/drawer';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { Portal } from '../../internal/portal.tsx';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useDialog } from '../../internal/dialog.zag.ts';

export interface DrawerContentProps extends DrawerVariantProps, HTMLAttributes<HTMLDivElement> {}

/** Panel docked to an edge, rendered in a portal. Stays mounted until the exit ends. */
export const DrawerContent = forwardRef<HTMLDivElement, DrawerContentProps>(function DrawerContent(
  { side, size, className, ...rest },
  ref,
) {
  const { api, presence } = useDialog();
  const merged = useMergedRef(ref, presence.setNode);
  const resolved = drawerVariants({ side, size });
  const state = api.open ? 'open' : 'closed';
  return (
    <Portal>
      {(api.open || presence.present) && (
        <div {...resolved.attrs} className={resolved.class} data-state={state}>
          <div className="t-drawer__backdrop" {...api.getBackdropProps()} />
          <div className="t-drawer__positioner" {...api.getPositionerProps()}>
            <div
              {...api.getContentProps()}
              {...rest}
              ref={merged}
              className={cx('t-drawer__content', className)}
              data-state={state}
              hidden={false}
            />
          </div>
        </div>
      )}
    </Portal>
  );
});
