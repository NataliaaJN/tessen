'use client';

import { expandingCardsVariants } from '@tessen-ui/core/contracts/expanding-cards';
import { expandFrames, FLIP_EASING, motionAllowed, type StackItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { inertWhen } from '../../internal/inert.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface ExpandingCardsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: StackItem[];
  closeLabel?: string;
}

export const ExpandingCards = forwardRef<HTMLDivElement, ExpandingCardsProps>(
  function ExpandingCards({ items, closeLabel = 'Close', className, ...rest }, ref) {
    const root = useRef<HTMLDivElement>(null);
    const detail = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState<string>();
    const origin = useRef<HTMLElement>(undefined);
    const resolved = expandingCardsVariants();
    const item = items.find((entry) => entry.value === open);

    /** Grows the detail out of its card, or shrinks it back. */
    const play = (back: boolean) => {
      const panel = detail.current;
      const card = origin.current;
      if (!root.current || !panel || !card || typeof panel.animate !== 'function') return;
      if (!motionAllowed(panel)) return;
      const frames = expandFrames(
        root.current.getBoundingClientRect(),
        card.getBoundingClientRect(),
      );
      return panel.animate(back ? frames.reverse() : frames, {
        duration: back ? 280 : 400,
        easing: FLIP_EASING,
        fill: back ? 'forwards' : 'none',
      });
    };

    useIsoLayoutEffect(() => {
      if (open === undefined) {
        origin.current?.focus();
        return;
      }
      detail.current?.querySelector('button')?.focus();
      play(false);
    }, [open]);

    const close = () => {
      const leaving = play(true);
      if (leaving) leaving.onfinish = () => setOpen(undefined);
      else setOpen(undefined);
    };

    return (
      <div
        {...rest}
        {...resolved.attrs}
        ref={useMergedRef(ref, root)}
        className={cx(resolved.class, className)}
      >
        <ul className="t-expanding-cards__list" {...inertWhen(item !== undefined)}>
          {items.map((entry) => (
            <li key={entry.value}>
              <button
                type="button"
                className="t-expanding-cards__card"
                aria-expanded={open === entry.value}
                onClick={(event) => {
                  origin.current = event.currentTarget;
                  setOpen(entry.value);
                }}
              >
                {entry.title}
              </button>
            </li>
          ))}
        </ul>
        {item && (
          <div
            ref={detail}
            className="t-expanding-cards__detail"
            role="group"
            aria-label={item.title}
            onKeyDown={(event) => {
              if (event.key !== 'Escape') return;
              event.stopPropagation();
              close();
            }}
          >
            <span className="t-expanding-cards__title">{item.title}</span>
            {item.description && (
              <p className="t-expanding-cards__description">{item.description}</p>
            )}
            <button
              type="button"
              className="t-button t-expanding-cards__close"
              data-variant="ghost"
              data-size="sm"
              onClick={close}
            >
              {closeLabel}
            </button>
          </div>
        )}
      </div>
    );
  },
);
