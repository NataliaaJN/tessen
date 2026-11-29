'use client';

import { cardDeckVariants } from '@tessen-ui/core/contracts/card-deck';
import { deckRelease, motionAllowed, moveItem, type StackItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useIsoLayoutEffect } from '../../internal/use-iso-layout-effect.ts';

export interface CardDeckProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: StackItem[];
  /** The card now on top. */
  onTopChange?: (value: string) => void;
  nextLabel?: string;
  previousLabel?: string;
}

/** Where a released card was, so it can leave from there once it is at the back. */
interface Flight {
  card: HTMLElement;
  from: string;
  dx: number;
  dy: number;
}

export const CardDeck = forwardRef<HTMLDivElement, CardDeckProps>(function CardDeck(
  { items, onTopChange, nextLabel = 'Next', previousLabel = 'Previous', className, ...rest },
  ref,
) {
  // Card values from the top down. The DOM order never changes: only each card's depth does.
  const [order, setOrder] = useState(() => items.map((item) => item.value));
  const [source, setSource] = useState(items);
  const drag = useRef<{ id: number; x: number; y: number; at: number }>(undefined);
  const flight = useRef<Flight>(undefined);
  const resolved = cardDeckVariants();
  if (source !== items) {
    setSource(items);
    setOrder(items.map((item) => item.value));
  }
  const top = items.find((item) => item.value === order[0]);

  // A dragged card flies a little further, drops behind the pile and slides into the last place.
  useIsoLayoutEffect(() => {
    const pending = flight.current;
    if (!pending) return;
    flight.current = undefined;
    const { card, from, dx, dy } = pending;
    if (typeof card.animate !== 'function' || !motionAllowed(card)) return;
    const reach = (card.offsetWidth * 0.9) / (Math.hypot(dx, dy) || 1);
    const above = items.length + 1;
    card.animate(
      [
        { translate: from, rotate: '0deg', scale: '1', zIndex: above },
        { translate: `${dx * reach}px ${dy * reach}px`, zIndex: above, offset: 0.4 },
        { zIndex: 0, offset: 0.41 },
        {},
      ],
      { duration: 500, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
  }, [order]);

  const show = (next: string[]) => {
    setOrder(next);
    if (next[0] !== undefined) onTopChange?.(next[0]);
  };
  const forward = () => show(moveItem(order, 0, order.length - 1));
  const back = () => show(moveItem(order, order.length - 1, 0));

  const settle = (card: HTMLElement) => {
    drag.current = undefined;
    delete card.dataset['dragging'];
    card.style.removeProperty('--_x');
    card.style.removeProperty('--_y');
  };

  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <ul className="t-card-deck__list">
        {items.map((item) => {
          const depth = Math.max(order.indexOf(item.value), 0);
          return (
            <li
              key={item.value}
              className="t-card-deck__card"
              data-top={depth === 0 ? '' : undefined}
              aria-hidden={depth === 0 ? undefined : true}
              style={{ '--_depth': depth, '--_count': items.length } as CSSProperties}
              onPointerDown={(event) => {
                if (depth !== 0 || event.button !== 0 || drag.current || items.length < 2) return;
                const card = event.currentTarget;
                card.setPointerCapture?.(event.pointerId);
                card.getAnimations?.().forEach((animation) => animation.cancel());
                card.dataset['dragging'] = '';
                drag.current = {
                  id: event.pointerId,
                  x: event.clientX,
                  y: event.clientY,
                  at: event.timeStamp,
                };
              }}
              onPointerMove={(event) => {
                const start = drag.current;
                if (!start || start.id !== event.pointerId) return;
                event.currentTarget.style.setProperty('--_x', `${event.clientX - start.x}px`);
                event.currentTarget.style.setProperty('--_y', `${event.clientY - start.y}px`);
              }}
              onPointerUp={(event) => {
                const start = drag.current;
                if (!start || start.id !== event.pointerId) return;
                const card = event.currentTarget;
                const dx = event.clientX - start.x;
                const dy = event.clientY - start.y;
                const leaves = deckRelease(dx, dy, event.timeStamp - start.at);
                if (leaves) {
                  flight.current = { card, from: getComputedStyle(card).translate, dx, dy };
                }
                settle(card);
                if (leaves) forward();
              }}
              onPointerCancel={(event) => {
                if (drag.current?.id === event.pointerId) settle(event.currentTarget);
              }}
            >
              <span className="t-card-deck__title">{item.title}</span>
              {item.description && (
                <span className="t-card-deck__description">{item.description}</span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="t-card-deck__controls">
        <button
          type="button"
          className="t-button t-card-deck__previous"
          data-variant="ghost"
          data-size="sm"
          onClick={back}
        >
          {previousLabel}
        </button>
        <button
          type="button"
          className="t-button t-card-deck__next"
          data-variant="ghost"
          data-size="sm"
          onClick={forward}
        >
          {nextLabel}
        </button>
      </div>
      <span className="t-visually-hidden" aria-live="polite">
        {top?.title}
      </span>
    </div>
  );
});
