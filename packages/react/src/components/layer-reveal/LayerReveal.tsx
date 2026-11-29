'use client';

import { layerRevealVariants } from '@tessen-ui/core/contracts/layer-reveal';
import type { StackItem } from '@tessen-ui/core/motion';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface LayerRevealProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The layers, from the bottom one to the one on top. */
  items: StackItem[];
  /** Accessible name of the button that separates the layers. */
  label?: string;
  defaultOpen?: boolean;
}

export const LayerReveal = forwardRef<HTMLDivElement, LayerRevealProps>(function LayerReveal(
  { items, label = 'Show the layers', defaultOpen = false, className, ...rest },
  ref,
) {
  const [open, setOpen] = useState(defaultOpen);
  const resolved = layerRevealVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-open={open ? '' : undefined}
      style={{ '--_count': items.length, ...rest.style } as CSSProperties}
    >
      <button
        type="button"
        className="t-layer-reveal__stack"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {items.map((item, index) => (
          <span
            key={item.value}
            className="t-layer-reveal__layer"
            aria-hidden="true"
            style={{ '--_i': index } as CSSProperties}
          >
            <span className="t-layer-reveal__title">{item.title}</span>
          </span>
        ))}
      </button>
      <ol className="t-visually-hidden">
        {items.map((item) => (
          <li key={item.value}>
            {item.title}
            {item.description && `: ${item.description}`}
          </li>
        ))}
      </ol>
    </div>
  );
});
