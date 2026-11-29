'use client';

import {
  stepState,
  stepperVariants,
  type StepperStep,
  type StepperVariantProps,
} from '@tessen-ui/core/contracts/stepper';
import { forwardRef, type OlHTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface StepperProps extends StepperVariantProps, OlHTMLAttributes<HTMLOListElement> {
  steps: readonly StepperStep[];
  /** Index (from 0) of the active step. `steps.length` marks all of them complete. */
  current?: number;
  /** Read by screen readers on finished steps. */
  completedLabel?: string;
}

export const Stepper = forwardRef<HTMLOListElement, StepperProps>(function Stepper(
  { steps, current = 0, orientation, completedLabel = 'Completed', className, ...rest },
  ref,
) {
  const resolved = stepperVariants({ orientation });
  return (
    <ol {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      {steps.map((step, index) => (
        <li
          key={index}
          className="t-stepper__step"
          data-state={stepState(index, current)}
          aria-current={index === current ? 'step' : undefined}
        >
          <span className="t-stepper__marker" aria-hidden="true">
            {index < current ? (
              <svg viewBox="0 0 16 16" focusable="false">
                <path d="M3.5 8.5l3 3 6-7" />
              </svg>
            ) : (
              index + 1
            )}
          </span>
          <span className="t-stepper__text">
            <span className="t-stepper__title">{step.title}</span>
            {step.description && <span className="t-stepper__description">{step.description}</span>}
            {index < current && <span className="t-stepper__status">{completedLabel}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
});
