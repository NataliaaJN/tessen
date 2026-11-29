'use client';

import { beamLinkVariants } from '@tessen-ui/core/contracts/beam-link';
import { beamPath, BEAM_ROW, type MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface BeamLinkProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The sources, each linked to the hub. */
  items: MotionItem[];
  /** Name of what they connect to. */
  hub: string;
}

export const BeamLink = forwardRef<HTMLDivElement, BeamLinkProps>(function BeamLink(
  { items, hub, className, ...rest },
  ref,
) {
  const resolved = beamLinkVariants();
  const height = items.length * BEAM_ROW;
  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <ul className="t-beam-link__list">
        {items.map((item) => (
          <li key={item.value} className="t-beam-link__item">
            {item.icon && <span aria-hidden="true">{item.icon}</span>}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
      <svg
        className="t-beam-link__wires"
        viewBox={`0 0 100 ${height}`}
        style={{ '--_rows': items.length } as CSSProperties}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {items.map((item, index) => (
          <g key={item.value} style={{ '--_i': index } as CSSProperties}>
            <path className="t-beam-link__wire" d={beamPath(index, items.length)} />
            <path
              className="t-beam-link__beam"
              d={beamPath(index, items.length)}
              pathLength={100}
            />
          </g>
        ))}
      </svg>
      <span className="t-beam-link__hub">{hub}</span>
    </div>
  );
});
