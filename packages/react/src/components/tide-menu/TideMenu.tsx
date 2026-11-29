'use client';

import { tideMenuVariants } from '@tessen-ui/core/contracts/tide-menu';
import type { GalleryItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface TideMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The tools; `title` names each one and `description` explains it below. */
  items: GalleryItem[];
  /** Accessible name of the tools. */
  label?: string;
  onValueChange?: (value: string) => void;
}

export const TideMenu = forwardRef<HTMLDivElement, TideMenuProps>(function TideMenu(
  { items, label = 'Tools', onValueChange, className, ...rest },
  ref,
) {
  const [active, setActive] = useState(0);
  const resolved = tideMenuVariants();
  const item = items[active];
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      style={{ '--_count': items.length, '--_active': active, ...rest.style } as CSSProperties}
    >
      <div className="t-tide-menu__tools" role="group" aria-label={label}>
        {/* A new key restarts the swell on every change. */}
        <span className="t-tide-menu__tide" aria-hidden="true">
          <span key={active} className="t-tide-menu__swell" />
        </span>
        {items.map((entry, index) => (
          <button
            key={entry.value}
            type="button"
            className="t-tide-menu__tool"
            aria-label={entry.title}
            aria-pressed={index === active}
            onClick={() => {
              setActive(index);
              onValueChange?.(entry.value);
            }}
          >
            <span aria-hidden="true">{entry.icon ?? entry.title.charAt(0)}</span>
          </button>
        ))}
      </div>
      {item && (
        <div className="t-tide-menu__context" aria-live="polite">
          <span key={item.value} className="t-tide-menu__text">
            <span className="t-tide-menu__title">{item.title}</span>
            {item.description && <span>{item.description}</span>}
          </span>
        </div>
      )}
    </div>
  );
});
