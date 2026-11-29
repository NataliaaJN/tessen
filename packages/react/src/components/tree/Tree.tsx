'use client';

import {
  treeKey,
  treeRows,
  treeVariants,
  type TreeNode,
  type TreeVariantProps,
} from '@tessen-ui/core/contracts/tree';
import {
  forwardRef,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable, useMergedRef } from '../../internal/use-controllable.ts';

export interface TreeProps
  extends TreeVariantProps, Omit<HTMLAttributes<HTMLUListElement>, 'defaultValue' | 'onChange'> {
  items: readonly TreeNode[];
  /** The selected node. */
  value?: string;
  /** Initial selection when `value` is not used. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The open branches. */
  expanded?: string[];
  /** Initially open branches when `expanded` is not used. */
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
}

/** A hierarchy with one selectable row at a time. Give it an accessible name. */
export const Tree = forwardRef<HTMLUListElement, TreeProps>(function Tree(
  {
    items,
    value,
    defaultValue = '',
    onValueChange,
    expanded,
    defaultExpanded = [],
    onExpandedChange,
    size,
    className,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [selected, setSelected] = useControllable(value, defaultValue, onValueChange);
  const [open, setOpen] = useControllable(expanded, defaultExpanded, onExpandedChange);
  const [focused, setFocused] = useState<string>();
  const root = useRef<HTMLUListElement>(null);
  const merged = useMergedRef(ref, root);
  const resolved = treeVariants({ size });
  const rows = treeRows(items, open);
  // The single tab stop: the focused row, else the selected one, else the first.
  const stop = [focused, selected, rows[0]?.value].find((v) => rows.some((r) => r.value === v));

  const element = (target: string) =>
    Array.from(root.current?.querySelectorAll<HTMLElement>('[role="treeitem"]') ?? []).find(
      (node) => node.dataset['value'] === target,
    );

  const toggle = (target: string) =>
    setOpen(open.includes(target) ? open.filter((v) => v !== target) : [...open, target]);

  function keyDown(event: KeyboardEvent<HTMLUListElement>) {
    onKeyDown?.(event);
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const from = (event.target as HTMLElement).dataset['value'];
    const action = from === undefined ? undefined : treeKey(rows, from, event.key);
    if (!action) return;
    event.preventDefault();
    if (action.type === 'focus') {
      setFocused(action.value);
      element(action.value)?.focus();
    } else if (action.type === 'expand') setOpen([...open, ...action.values]);
    else if (action.type === 'collapse') toggle(action.value);
    else if (!element(action.value)?.hasAttribute('aria-disabled')) setSelected(action.value);
  }

  const branch = (nodes: readonly TreeNode[], level: number, path: string) =>
    nodes.map((node, index) => {
      const key = `${path}-${index}`;
      const children = node.children ?? [];
      const parent = children.length > 0;
      const isOpen = parent && open.includes(node.value);
      return (
        <li
          key={node.value}
          className="t-tree__item"
          role="treeitem"
          data-value={node.value}
          aria-labelledby={`${id}${key}`}
          aria-level={level}
          aria-posinset={index + 1}
          aria-setsize={nodes.length}
          aria-expanded={parent ? isOpen : undefined}
          aria-selected={selected === node.value}
          aria-disabled={node.disabled || undefined}
          tabIndex={stop === node.value ? 0 : -1}
          onFocus={(event) => {
            if (event.target === event.currentTarget) setFocused(node.value);
          }}
        >
          <div
            className="t-tree__row"
            style={{ ['--_level' as string]: level }}
            onClick={() => {
              element(node.value)?.focus();
              if (node.disabled) return;
              if (parent) toggle(node.value);
              setSelected(node.value);
            }}
          >
            <span
              className="t-tree__toggle"
              data-leaf={parent ? undefined : ''}
              aria-hidden="true"
            />
            <span className="t-tree__label" id={`${id}${key}`}>
              {node.label}
            </span>
          </div>
          {isOpen && (
            <ul className="t-tree__group" role="group">
              {branch(children, level + 1, key)}
            </ul>
          )}
        </li>
      );
    });

  return (
    <ul
      {...rest}
      {...resolved.attrs}
      ref={merged}
      role="tree"
      className={cx(resolved.class, className)}
      onKeyDown={keyDown}
    >
      {branch(items, 1, '')}
    </ul>
  );
});
