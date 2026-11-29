import {
  meterGroupVariants,
  meterSegments,
  type MeterGroupVariantProps,
  type MeterItem,
} from '@tessen-ui/core/contracts/meter-group';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface MeterGroupProps extends MeterGroupVariantProps, HTMLAttributes<HTMLDivElement> {
  items: readonly MeterItem[];
  /** The value of a full bar. */
  max?: number;
}

/** Parts of a whole in one bar, with a legend. Give it an accessible name. */
export const MeterGroup = forwardRef<HTMLDivElement, MeterGroupProps>(function MeterGroup(
  { items, max = 100, size, className, ...rest },
  ref,
) {
  const resolved = meterGroupVariants({ size });
  const segments = meterSegments(items, max);
  return (
    <div
      role="group"
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
    >
      <div className="t-meter-group__bar" aria-hidden="true">
        {segments.map((segment, index) => (
          <span
            key={index}
            className="t-meter-group__segment"
            data-tone={segment.tone}
            style={{ inlineSize: `${segment.percent}%` }}
          />
        ))}
      </div>
      <ul className="t-meter-group__legend">
        {segments.map((segment, index) => (
          <li key={index} className="t-meter-group__item">
            <span className="t-meter-group__swatch" data-tone={segment.tone} aria-hidden="true" />
            <span className="t-meter-group__label">{segment.label}</span>
            <span className="t-meter-group__value">{segment.percent}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
