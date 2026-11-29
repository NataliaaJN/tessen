'use client';

import {
  listboxVariants,
  matchOption,
  nextEnabled,
  toggleSelection,
  type ListboxItem,
  type ListboxVariantProps,
} from '@tessen-ui/core/contracts/listbox';
import { forwardRef, useId, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface ListboxProps
  extends ListboxVariantProps, Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  items: readonly ListboxItem[];
  /** A string in single mode, an array with `multiple`. */
  value?: string | string[];
  /** Initial value when `value` is not used. */
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  multiple?: boolean;
  disabled?: boolean;
  /** Name of the hidden inputs that carry the selection in a form. */
  name?: string;
}

function asList(value: string | string[] | undefined): string[] | undefined {
  if (value === undefined) return undefined;
  if (Array.isArray(value)) return value;
  return value ? [value] : [];
}

/** An always visible list of options. Give it an accessible name. */
export const Listbox = forwardRef<HTMLDivElement, ListboxProps>(function Listbox(
  {
    items,
    value,
    defaultValue,
    onValueChange,
    multiple = false,
    disabled,
    name,
    size,
    className,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [selected, setSelected] = useControllable<string[]>(
    asList(value),
    asList(defaultValue) ?? [],
    (next) => onValueChange?.(multiple ? next : (next[0] ?? '')),
  );
  const [active, setActive] = useState<number | null>(null);
  const resolved = listboxVariants({ size });
  const first = items.findIndex((item) => selected.includes(item.value) && !item.disabled);
  const current = active ?? (first >= 0 ? first : nextEnabled(items, -1, 1));

  const choose = (index: number) => {
    const item = items[index];
    if (disabled || !item || item.disabled) return;
    setActive(index);
    if (multiple || !selected.includes(item.value))
      setSelected(toggleSelection(selected, item.value, multiple));
  };

  const goTo = (index: number) => {
    if (index < 0 || index >= items.length) return;
    // In single mode the selection follows the focus.
    if (multiple) setActive(index);
    else choose(index);
    document.getElementById(`${id}-${index}`)?.scrollIntoView?.({ block: 'nearest' });
  };

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (disabled) return;
    const { key } = event;
    const command = event.ctrlKey || event.metaKey || event.altKey;
    if (key === 'ArrowDown') goTo(nextEnabled(items, current, 1));
    else if (key === 'ArrowUp') goTo(nextEnabled(items, current, -1));
    else if (key === 'Home') goTo(nextEnabled(items, -1, 1));
    else if (key === 'End') goTo(nextEnabled(items, items.length, -1));
    else if (key === ' ' || key === 'Enter') choose(current);
    else if (multiple && key.toLowerCase() === 'a' && (event.ctrlKey || event.metaKey))
      setSelected(items.filter((item) => !item.disabled).map((item) => item.value));
    else if (key.length === 1 && !command) goTo(matchOption(items, current, key));
    else return;
    event.preventDefault();
  }

  return (
    <div
      {...rest}
      {...resolved.attrs}
      ref={ref}
      role="listbox"
      className={cx(resolved.class, className)}
      tabIndex={disabled ? undefined : 0}
      aria-multiselectable={multiple || undefined}
      aria-disabled={disabled || undefined}
      aria-activedescendant={disabled || !items[current] ? undefined : `${id}-${current}`}
      onKeyDown={keyDown}
    >
      {items.map((item, index) => (
        <div
          key={item.value}
          id={`${id}-${index}`}
          className="t-listbox__option"
          role="option"
          data-value={item.value}
          data-active={index === current ? '' : undefined}
          aria-selected={selected.includes(item.value)}
          aria-disabled={item.disabled || undefined}
          onClick={() => choose(index)}
        >
          <span className="t-listbox__indicator" aria-hidden="true" />
          {item.label}
        </div>
      ))}
      {name &&
        selected.map((entry) => (
          <input key={entry} type="hidden" name={name} value={entry} disabled={disabled} />
        ))}
    </div>
  );
});
