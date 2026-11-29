'use client';

import type { ListboxItem } from '@tessen-ui/core/contracts/listbox';
import {
  multiSelectText,
  multiSelectVariants,
  type MultiSelectVariantProps,
} from '@tessen-ui/core/contracts/multi-select';
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { floatPanel } from '../../internal/float-panel.ts';
import { useControllable, useMergedRef } from '../../internal/use-controllable.ts';
import { useDismiss } from '../../internal/use-dismiss.ts';
import { Listbox } from '../listbox/index.ts';

export interface MultiSelectProps
  extends
    MultiSelectVariantProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  items: readonly ListboxItem[];
  label: ReactNode;
  value?: string[];
  /** Initial value when `value` is not used. */
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  /** Above this many choices the button shows `countLabel` instead of the labels. */
  maxLabels?: number;
  /** `{count}` is replaced. */
  countLabel?: string;
  /** Name of the hidden inputs that carry the selection in a form. */
  name?: string;
  disabled?: boolean;
}

/** A button that opens a list where several options can be chosen. */
export const MultiSelect = forwardRef<HTMLDivElement, MultiSelectProps>(function MultiSelect(
  {
    items,
    label,
    value,
    defaultValue = [],
    onValueChange,
    placeholder = 'Select options',
    maxLabels = 3,
    countLabel = '{count} selected',
    name,
    size,
    invalid,
    disabled,
    className,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [selected, setSelected] = useControllable(value, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(ref, root);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const resolved = multiSelectVariants({ size, invalid });
  const text = multiSelectText(items, selected, maxLabels, countLabel);

  useDismiss(root, open, () => setOpen(false));
  useEffect(() => {
    if (!open || !trigger.current || !panel.current) return;
    const stop = floatPanel(trigger.current, panel.current, true);
    list.current?.focus();
    return stop;
  }, [open]);

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={merged}
      className={cx(resolved.class, className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!open || event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <span className="t-multi-select__label" id={`${id}-label`}>
        {label}
      </span>
      <button
        ref={trigger}
        type="button"
        id={`${id}-trigger`}
        className="t-multi-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-labelledby={`${id}-label ${id}-trigger`}
        data-invalid={invalid ? '' : undefined}
        disabled={disabled}
        onClick={() => setOpen(!open)}
      >
        <span className="t-multi-select__value" data-placeholder={text ? undefined : ''}>
          {text || placeholder}
        </span>
        <span className="t-multi-select__chevron" aria-hidden="true" />
      </button>
      {open && (
        <div ref={panel} className="t-multi-select__panel">
          <Listbox
            ref={list}
            id={`${id}-list`}
            multiple
            items={items}
            value={selected}
            size={size}
            aria-labelledby={`${id}-label`}
            onValueChange={(next) => setSelected(next as string[])}
          />
        </div>
      )}
      {name &&
        selected.map((entry) => (
          <input key={entry} type="hidden" name={name} value={entry} disabled={disabled} />
        ))}
    </div>
  );
});
