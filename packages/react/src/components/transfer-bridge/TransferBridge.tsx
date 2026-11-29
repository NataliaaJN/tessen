'use client';

import { transferBridgeVariants } from '@tessen-ui/core/contracts/transfer-bridge';
import { flyTo, type MotionItem } from '@tessen-ui/core/motion';
import { forwardRef, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { useMergedRef } from '../../internal/use-controllable.ts';

export interface TransferBridgeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: MotionItem[];
  /** Name of the destination. */
  targetLabel?: string;
  actionLabel?: string;
  resetLabel?: string;
  /** Every value now in the destination. */
  onTransfer?: (values: string[]) => void;
}

export const TransferBridge = forwardRef<HTMLDivElement, TransferBridgeProps>(
  function TransferBridge(
    {
      items,
      targetLabel = 'In your collection',
      actionLabel = 'Move selection',
      resetLabel = 'Bring them back',
      onTransfer,
      className,
      ...rest
    },
    ref,
  ) {
    const root = useRef<HTMLDivElement>(null);
    const target = useRef<HTMLDivElement>(null);
    const [selected, setSelected] = useState<string[]>([]);
    const [moved, setMoved] = useState<string[]>([]);
    const resolved = transferBridgeVariants();

    const send = () => {
      selected.forEach((value, index) => {
        const piece = root.current?.querySelector(`[data-value="${value}"]`);
        if (piece) flyTo(root.current, piece, target.current, index * 70);
      });
      const next = [...moved, ...selected];
      setMoved(next);
      setSelected([]);
      onTransfer?.(next);
    };

    return (
      <div
        {...rest}
        {...resolved.attrs}
        ref={useMergedRef(ref, root)}
        className={cx(resolved.class, className)}
      >
        <div className="t-transfer-bridge__scene">
          <ul className="t-transfer-bridge__origin">
            {items.map((item) => (
              <li key={item.value}>
                <button
                  type="button"
                  className="t-transfer-bridge__piece"
                  data-value={item.value}
                  aria-label={item.label}
                  aria-pressed={selected.includes(item.value)}
                  disabled={moved.includes(item.value)}
                  onClick={() =>
                    setSelected((now) =>
                      now.includes(item.value)
                        ? now.filter((value) => value !== item.value)
                        : [...now, item.value],
                    )
                  }
                >
                  <span aria-hidden="true">{item.icon ?? item.label.charAt(0)}</span>
                </button>
              </li>
            ))}
          </ul>
          <div ref={target} className="t-transfer-bridge__target" role="status">
            <span key={moved.length} className="t-transfer-bridge__count">
              {moved.length}
            </span>
            <span>{targetLabel}</span>
          </div>
        </div>
        <button
          type="button"
          className="t-button t-transfer-bridge__action"
          data-variant="secondary"
          data-size="sm"
          disabled={!selected.length && moved.length < items.length}
          onClick={() => {
            if (selected.length) return send();
            setMoved([]);
            onTransfer?.([]);
          }}
        >
          {!selected.length && moved.length === items.length ? resetLabel : actionLabel}
        </button>
      </div>
    );
  },
);
