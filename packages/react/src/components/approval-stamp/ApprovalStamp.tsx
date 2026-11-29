'use client';

import { approvalStampVariants } from '@tessen-ui/core/contracts/approval-stamp';
import { forwardRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface ApprovalStampProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Title of the document under review. */
  title: string;
  description?: string;
  stampLabel?: string;
  actionLabel?: string;
  resetLabel?: string;
  onApprovedChange?: (approved: boolean) => void;
}

export const ApprovalStamp = forwardRef<HTMLDivElement, ApprovalStampProps>(function ApprovalStamp(
  {
    title,
    description,
    stampLabel = 'Approved',
    actionLabel = 'Approve',
    resetLabel = 'New version',
    onApprovedChange,
    className,
    ...rest
  },
  ref,
) {
  const [approved, setApproved] = useState(false);
  const resolved = approvalStampVariants();
  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-approved={approved ? '' : undefined}
    >
      <div className="t-approval-stamp__document">
        <span className="t-approval-stamp__title">{title}</span>
        {description && <span className="t-approval-stamp__description">{description}</span>}
        <span className="t-approval-stamp__lines" aria-hidden="true" />
        {approved && (
          <span className="t-approval-stamp__seal" aria-hidden="true">
            <span>✓</span>
            <span>{stampLabel}</span>
          </span>
        )}
      </div>
      <button
        type="button"
        className="t-button"
        data-variant="secondary"
        data-size="sm"
        onClick={() => {
          setApproved(!approved);
          onApprovedChange?.(!approved);
        }}
      >
        {approved ? resetLabel : actionLabel}
      </button>
      <span className="t-visually-hidden" role="status">
        {approved ? stampLabel : ''}
      </span>
    </div>
  );
});
