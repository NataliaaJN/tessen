import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const treeVariants = defineVariants({
  base: 't-tree',
  variants: { size: ['md', 'sm'] },
  defaults: { size: 'md' },
});

export type TreeVariantProps = NonNullable<Parameters<typeof treeVariants>[0]>;

export interface TreeNode {
  value: string;
  label: string;
  disabled?: boolean;
  children?: TreeNode[];
}

/** One visible row of the tree, in reading order. */
export interface TreeRow {
  value: string;
  label: string;
  parent: string | undefined;
  /** `undefined` for leaves. */
  expanded: boolean | undefined;
}

/** The rows that are visible with these open branches, top to bottom. */
export function treeRows(
  nodes: readonly TreeNode[],
  expanded: readonly string[],
  parent?: string,
): TreeRow[] {
  return nodes.flatMap((node) => {
    const children = node.children ?? [];
    const open = children.length > 0 && expanded.includes(node.value);
    const row: TreeRow = {
      value: node.value,
      label: node.label,
      parent,
      expanded: children.length > 0 ? open : undefined,
    };
    return open ? [row, ...treeRows(children, expanded, node.value)] : [row];
  });
}

export type TreeAction =
  | { type: 'focus'; value: string }
  | { type: 'expand'; values: string[] }
  | { type: 'collapse'; value: string }
  | { type: 'select'; value: string };

/** What a key does on the focused row (APG tree view). `undefined`: the tree does not handle it. */
export function treeKey(
  rows: readonly TreeRow[],
  focused: string,
  key: string,
): TreeAction | undefined {
  const index = rows.findIndex((r) => r.value === focused);
  const row = rows[index];
  if (!row) return undefined;
  const focus = (target: TreeRow | undefined): TreeAction => ({
    type: 'focus',
    value: target?.value ?? focused,
  });
  switch (key) {
    case 'ArrowDown':
      return focus(rows[index + 1]);
    case 'ArrowUp':
      return focus(rows[index - 1]);
    case 'Home':
      return focus(rows[0]);
    case 'End':
      return focus(rows[rows.length - 1]);
    case 'ArrowRight':
      if (row.expanded === false) return { type: 'expand', values: [row.value] };
      return focus(row.expanded ? rows[index + 1] : row);
    case 'ArrowLeft':
      if (row.expanded) return { type: 'collapse', value: row.value };
      return { type: 'focus', value: row.parent ?? focused };
    case 'Enter':
    case ' ':
      return { type: 'select', value: row.value };
    case '*':
      return {
        type: 'expand',
        values: rows
          .filter((r) => r.parent === row.parent && r.expanded === false)
          .map((r) => r.value),
      };
    default: {
      if (key.length !== 1) return undefined;
      const query = key.toLocaleLowerCase();
      const ordered = [...rows.slice(index + 1), ...rows.slice(0, index + 1)];
      return focus(ordered.find((r) => r.label.toLocaleLowerCase().startsWith(query)));
    }
  }
}

/** Fixture: "src" (App, Main) and "README". */
const named = { 'aria-label': 'Files' };
const item = (value: string) => `[data-value="${value}"]`;
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a named tree with closed branches and one row in the tab order',
    props: { attrs: named },
    expect: {
      role: 'tree',
      name: 'Files',
      classes: ['t-tree'],
      attrs: { 'data-size': 'md' },
      parts: { [item('app')]: false },
      within: {
        [item('src')]: {
          attrs: {
            'aria-expanded': 'false',
            'aria-level': '1',
            'aria-setsize': '2',
            tabindex: '0',
          },
        },
        [item('readme')]: { attrs: { 'aria-expanded': null, tabindex: '-1' } },
      },
    },
  },
  {
    id: 'expand',
    describe: 'Right opens a branch, then moves into it',
    props: { attrs: named },
    steps: [
      { do: 'key', key: 'ArrowRight', target: item('src') },
      { do: 'key', key: 'ArrowRight' },
    ],
    expect: {
      within: {
        [item('src')]: { attrs: { 'aria-expanded': 'true' } },
        [item('app')]: { focused: true, attrs: { 'aria-level': '2' } },
      },
    },
  },
  {
    id: 'collapse',
    describe: 'Left returns to the parent and then closes it',
    props: { attrs: named },
    steps: [
      { do: 'key', key: 'ArrowRight', target: item('src') },
      { do: 'key', key: 'ArrowRight' },
      { do: 'key', key: 'ArrowLeft' },
      { do: 'key', key: 'ArrowLeft' },
    ],
    expect: {
      parts: { [item('app')]: false },
      within: { [item('src')]: { focused: true, attrs: { 'aria-expanded': 'false' } } },
    },
  },
  {
    id: 'select',
    describe: 'Enter selects the focused row and reports it',
    props: { attrs: named },
    steps: [{ do: 'key', key: 'Enter', target: item('readme') }],
    expect: {
      emitted: ['readme'],
      within: { [item('readme')]: { attrs: { 'aria-selected': 'true' } } },
    },
  },
  {
    id: 'click-branch',
    describe: 'clicking a branch toggles it and selects it',
    props: { attrs: named },
    steps: [{ do: 'click', target: `${item('src')} > .t-tree__row` }],
    expect: {
      emitted: ['src'],
      within: { [item('src')]: { attrs: { 'aria-expanded': 'true', 'aria-selected': 'true' } } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-tree', 'custom'] },
  },
];

export const treeContract = defineContract({
  name: 'Tree',
  names: { vue: 'TTree', react: 'Tree' },
  category: 'data-display',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/treeview/',
  anatomy: ['root', 'item', 'row', 'toggle', 'label', 'group'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'expanded', type: 'string' },
    { name: 'defaultExpanded', type: 'string' },
    { name: 'size', type: 'enum', values: treeVariants.config.variants.size, default: 'md' },
  ],
  cases,
});
