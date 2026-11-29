'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  type DropdownMenuContentProps,
  type DropdownMenuItemProps,
  type DropdownMenuProps,
  type DropdownMenuSeparatorProps,
} from './DropdownMenu.tsx';
import { useDropdownMenu } from './dropdown-menu.zag.ts';

// The same menu as DropdownMenu, opened at the pointer instead of by a button.

export type ContextMenuProps = Omit<DropdownMenuProps, 'placement'>;

export const ContextMenu = (props: ContextMenuProps) => <DropdownMenu {...props} />;

export type ContextMenuTriggerProps = HTMLAttributes<HTMLDivElement>;

/**
 * The area that opens the menu (right click, long press, or the menu key while it has focus).
 * Offer the same actions somewhere visible too: nothing shows that this menu exists.
 */
export const ContextMenuTrigger = forwardRef<HTMLDivElement, ContextMenuTriggerProps>(
  function ContextMenuTrigger({ className, style, ...rest }, ref) {
    const { api } = useDropdownMenu();
    const props = api.getContextTriggerProps();
    return (
      <div
        tabIndex={0}
        {...props}
        {...rest}
        style={{ ...props.style, ...style }}
        ref={ref}
        className={cx('t-context-menu__trigger', className)}
      />
    );
  },
);

export type ContextMenuContentProps = DropdownMenuContentProps;
export const ContextMenuContent = DropdownMenuContent;
export type ContextMenuItemProps = DropdownMenuItemProps;
export const ContextMenuItem = DropdownMenuItem;
export type ContextMenuSeparatorProps = DropdownMenuSeparatorProps;
export const ContextMenuSeparator = DropdownMenuSeparator;
