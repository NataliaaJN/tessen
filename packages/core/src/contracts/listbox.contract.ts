import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const listboxVariants = defineVariants({
  base: 't-listbox',
  variants: { size: ['md', 'sm', 'lg'] },
  defaults: { size: 'md' },
});

export type ListboxVariantProps = NonNullable<Parameters<typeof listboxVariants>[0]>;

export interface ListboxItem {
  value: string;
  label: string;
  disabled?: boolean;
}

/**
 * Next enabled option from `from` in `direction` (stays put at the ends). Start with `from` -1
 * going forwards, or `items.length` going backwards, to find the first or last enabled one.
 */
export function nextEnabled(
  items: readonly { disabled?: boolean }[],
  from: number,
  direction: 1 | -1,
): number {
  for (let i = from + direction; i >= 0 && i < items.length; i += direction)
    if (!items[i]?.disabled) return i;
  return from;
}

/** Type-ahead: the next enabled option after `from` whose label starts with `text`. */
export function matchOption(items: readonly ListboxItem[], from: number, text: string): number {
  const query = text.toLocaleLowerCase();
  for (let step = 1; step <= items.length; step++) {
    const i = (Math.max(from, -1) + step) % items.length;
    const item = items[i];
    if (item && !item.disabled && item.label.toLocaleLowerCase().startsWith(query)) return i;
  }
  return from;
}

/** The selection after choosing `value`: replaced in single mode, toggled in multiple mode. */
export const toggleSelection = (
  selected: readonly string[],
  value: string,
  multiple: boolean,
): string[] => {
  if (!multiple) return [value];
  return selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value];
};

/** Fixture: "Apple", "Banana" (disabled) and "Cherry". */
const named = { 'aria-label': 'Fruit' };
const list = '[role="listbox"]';
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a named listbox of options with nothing selected',
    props: { attrs: named },
    expect: {
      role: 'listbox',
      name: 'Fruit',
      classes: ['t-listbox'],
      attrs: { 'data-size': 'md', tabindex: '0', 'aria-multiselectable': null },
      queries: [
        { role: 'option', name: 'Apple', attrs: { 'aria-selected': 'false' } },
        { role: 'option', name: 'Banana', attrs: { 'aria-disabled': 'true' } },
      ],
    },
  },
  {
    id: 'click',
    describe: 'clicking an option selects it',
    props: { attrs: named },
    steps: [{ do: 'click', target: '[data-value="cherry"]' }],
    expect: { queries: [{ role: 'option', name: 'Cherry', attrs: { 'aria-selected': 'true' } }] },
  },
  {
    id: 'keyboard',
    describe: 'arrows skip disabled options and select in single mode',
    props: { attrs: named, extra: { defaultValue: 'apple' } },
    steps: [{ do: 'key', key: 'ArrowDown', target: list }],
    expect: { queries: [{ role: 'option', name: 'Cherry', attrs: { 'aria-selected': 'true' } }] },
  },
  {
    id: 'multiple',
    describe: 'in multiple mode Space toggles the active option and keeps the others',
    props: { attrs: named, extra: { multiple: true } },
    steps: [
      { do: 'key', key: 'Space', target: list },
      { do: 'key', key: 'End' },
      { do: 'key', key: 'Space' },
    ],
    expect: {
      attrs: { 'aria-multiselectable': 'true' },
      queries: [
        { role: 'option', name: 'Apple', attrs: { 'aria-selected': 'true' } },
        { role: 'option', name: 'Cherry', attrs: { 'aria-selected': 'true' } },
      ],
    },
  },
  {
    id: 'disabled',
    describe: 'disabled leaves the tab order and ignores clicks',
    props: { attrs: named, extra: { disabled: true } },
    steps: [{ do: 'click', target: '[data-value="cherry"]' }],
    expect: {
      attrs: { 'aria-disabled': 'true', tabindex: null },
      queries: [{ role: 'option', name: 'Cherry', attrs: { 'aria-selected': 'false' } }],
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-listbox', 'custom'] },
  },
];

export const listboxContract = defineContract({
  name: 'Listbox',
  names: { vue: 'TListbox', react: 'Listbox' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/listbox/',
  anatomy: ['root', 'option', 'indicator'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'name', type: 'string' },
    { name: 'size', type: 'enum', values: listboxVariants.config.variants.size, default: 'md' },
    { name: 'multiple', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
  ],
  cases,
});
