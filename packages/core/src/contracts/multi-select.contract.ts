import { defineContract, type ContractCase } from './contract.ts';
import type { ListboxItem } from './listbox.contract.ts';
import { defineVariants } from '../variants.ts';

export const multiSelectVariants = defineVariants({
  base: 't-multi-select',
  variants: { size: ['md', 'sm', 'lg'], invalid: 'boolean' },
  defaults: { size: 'md', invalid: false },
});

export type MultiSelectVariantProps = NonNullable<Parameters<typeof multiSelectVariants>[0]>;

interface Box {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

/**
 * Where a floating panel goes, in viewport pixels: under its anchor, or above it when it only fits
 * there, aligned with the start edge and kept inside the viewport.
 */
export function panelPosition(
  anchor: Box,
  panel: { width: number; height: number },
  viewport: { width: number; height: number },
  rtl = false,
  gap = 4,
): { top: number; left: number } {
  const below = anchor.bottom + gap;
  const above = anchor.top - gap - panel.height;
  const start = rtl ? anchor.right - panel.width : anchor.left;
  return {
    top: below + panel.height > viewport.height && above >= 0 ? above : below,
    left: Math.max(gap, Math.min(start, viewport.width - panel.width - gap)),
  };
}

/**
 * The text of the closed control: the chosen labels in the order of the list, a count once there
 * are more than `max`, and an empty string (show the placeholder) when nothing is chosen.
 */
export function multiSelectText(
  items: readonly ListboxItem[],
  value: readonly string[],
  max: number,
  countLabel: string,
): string {
  const labels = items.filter((i) => value.includes(i.value)).map((i) => i.label);
  if (labels.length > max) return countLabel.replace('{count}', String(labels.length));
  return labels.join(', ');
}

/** Fixture: "Apple", "Banana" (disabled) and "Cherry", with the label "Fruit". */
const trigger = '.t-multi-select__trigger';
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a labelled button that shows the placeholder and keeps the list closed',
    props: {},
    expect: {
      classes: ['t-multi-select'],
      attrs: { 'data-size': 'md' },
      parts: { '[role="listbox"]': false },
      within: {
        [trigger]: { attrs: { 'aria-expanded': 'false', 'aria-haspopup': 'listbox' } },
        '.t-multi-select__value': { text: 'Select options' },
      },
    },
  },
  {
    id: 'open',
    describe: 'the button opens a multiselectable list and focuses it',
    props: {},
    steps: [{ do: 'click', target: trigger }],
    expect: {
      within: {
        [trigger]: { attrs: { 'aria-expanded': 'true' } },
        '[role="listbox"]': { attrs: { 'aria-multiselectable': 'true' }, focused: true },
      },
    },
  },
  {
    id: 'choose',
    describe: 'choosing keeps the list open and writes the labels in the button',
    props: {},
    steps: [
      { do: 'click', target: trigger },
      { do: 'click', target: '[data-value="cherry"]' },
      { do: 'click', target: '[data-value="apple"]' },
    ],
    expect: { within: { '.t-multi-select__value': { text: 'Apple, Cherry' } } },
  },
  {
    id: 'escape',
    describe: 'Escape closes the list and returns focus to the button',
    props: {},
    steps: [
      { do: 'click', target: trigger },
      { do: 'key', key: 'Escape' },
    ],
    expect: { within: { [trigger]: { focused: true, attrs: { 'aria-expanded': 'false' } } } },
  },
  {
    id: 'disabled',
    describe: 'disabled disables the button',
    props: { extra: { disabled: true } },
    expect: { within: { [trigger]: { attrs: { disabled: '' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-multi-select', 'custom'] },
  },
];

export const multiSelectContract = defineContract({
  name: 'MultiSelect',
  names: { vue: 'TMultiSelect', react: 'MultiSelect' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/listbox/',
  anatomy: ['root', 'label', 'trigger', 'value', 'panel'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'label', type: 'string', required: true },
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'placeholder', type: 'string', default: 'Select options' },
    { name: 'maxLabels', type: 'string', default: '3' },
    { name: 'countLabel', type: 'string', default: '{count} selected' },
    { name: 'name', type: 'string' },
    { name: 'size', type: 'enum', values: multiSelectVariants.config.variants.size, default: 'md' },
    { name: 'invalid', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
  ],
  cases,
});
