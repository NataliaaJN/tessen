'use client';

import { accordionGalleryVariants } from '@tessen-ui/core/contracts/accordion-gallery';
import type { GalleryItem } from '@tessen-ui/core/motion';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface AccordionGalleryProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'defaultValue' | 'onChange'
> {
  items: GalleryItem[];
  value?: string;
  /** The panel open at first; the first one by default. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const AccordionGallery = forwardRef<HTMLDivElement, AccordionGalleryProps>(
  function AccordionGallery(
    { items, value, defaultValue, onValueChange, className, ...rest },
    ref,
  ) {
    const [current, setCurrent] = useControllable(
      value,
      defaultValue ?? items[0]?.value,
      (next) => next !== undefined && onValueChange?.(next),
    );
    const resolved = accordionGalleryVariants();
    return (
      <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
        <ul
          className="t-accordion-gallery__list"
          style={{ '--_count': items.length } as CSSProperties}
        >
          {items.map((item) => (
            <li
              key={item.value}
              className="t-accordion-gallery__item"
              data-open={current === item.value ? '' : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setCurrent(item.value);
              }}
            >
              <button
                type="button"
                className="t-accordion-gallery__panel"
                aria-label={item.title}
                aria-pressed={current === item.value}
                onClick={() => setCurrent(item.value)}
              >
                {item.icon && (
                  <span className="t-accordion-gallery__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span className="t-accordion-gallery__text" aria-hidden="true">
                  <span className="t-accordion-gallery__title">{item.title}</span>
                  {item.description && <span>{item.description}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  },
);
