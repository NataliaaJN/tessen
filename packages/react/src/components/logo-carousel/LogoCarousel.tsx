'use client';

import { logoCarouselVariants } from '@tessen-ui/core/contracts/logo-carousel';
import { every, motionAllowed, wrapIndex, type MotionItem } from '@tessen-ui/core/motion';
import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';

export interface LogoCarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: MotionItem[];
  columns?: number;
  /** Milliseconds between turns. */
  interval?: number;
  paused?: boolean;
}

export const LogoCarousel = forwardRef<HTMLDivElement, LogoCarouselProps>(function LogoCarousel(
  {
    items,
    columns = 3,
    interval = 2200,
    paused = false,
    className,
    style,
    onPointerEnter,
    onPointerLeave,
    ...rest
  },
  ref,
) {
  const own = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const [held, setHeld] = useState(false);
  const resolved = logoCarouselVariants();
  const lists = Array.from({ length: columns }, (_, column) =>
    items.filter((_item, index) => index % columns === column),
  );

  useEffect(() => {
    if (paused || held || !own.current || !motionAllowed(own.current)) return;
    return every(interval, () => setTurn((value) => value + 1));
  }, [paused, held, interval]);

  const stateOf = (index: number, count: number) => {
    const active = wrapIndex(0, turn, count);
    if (index === active) return 'active';
    return index === wrapIndex(active, -1, count) ? 'past' : 'next';
  };

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={useMergedRef(ref, own)}
      className={cx(resolved.class, className)}
      style={{ ...style, '--_columns': columns } as CSSProperties}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        setHeld(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        setHeld(false);
      }}
    >
      <span className="t-logo-carousel__text">{items.map((item) => item.label).join(', ')}</span>
      {lists.map((list, column) => (
        <span
          key={column}
          className="t-logo-carousel__column"
          aria-hidden="true"
          style={{ '--_column': column } as CSSProperties}
        >
          {list.map((item, index) => (
            <span
              key={item.value}
              className="t-logo-carousel__item"
              data-state={stateOf(index, list.length)}
            >
              {item.icon} {item.label}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
});
