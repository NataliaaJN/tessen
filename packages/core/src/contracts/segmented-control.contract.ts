import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const segmentedControlVariants = defineVariants({
  base: 't-segmented',
  variants: { size: ['md', 'sm', 'lg'], block: 'boolean' },
  defaults: { size: 'md', block: false },
});

export type SegmentedControlVariantProps = NonNullable<
  Parameters<typeof segmentedControlVariants>[0]
>;

/**
 * Fixture: `SegmentedControl` with three `SegmentedControlItem`: "List" (value list),
 * "Board" (board) and "Calendar" (calendar, disabled).
 */
const named = { 'aria-label': 'View' };
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a named radiogroup',
    props: { attrs: named },
    expect: {
      role: 'radiogroup',
      name: 'View',
      classes: ['t-segmented'],
      attrs: { 'data-size': 'md' },
      queries: [{ role: 'radio', name: 'List', props: { checked: false } }],
    },
  },
  {
    id: 'default-value',
    describe: 'defaultValue checks that item',
    props: { attrs: named, extra: { defaultValue: 'board' } },
    expect: { queries: [{ role: 'radio', name: 'Board', props: { checked: true } }] },
  },
  {
    id: 'select',
    describe: 'clicking an item selects and reports it',
    props: { attrs: named, extra: { defaultValue: 'list' } },
    steps: [{ do: 'click', target: 'input[value="board"]' }],
    expect: {
      emitted: ['board'],
      queries: [{ role: 'radio', name: 'Board', props: { checked: true } }],
    },
  },
  {
    id: 'disabled-item',
    describe: 'an item can be disabled on its own',
    props: { attrs: named },
    expect: { queries: [{ role: 'radio', name: 'Calendar', props: { disabled: true } }] },
  },
  {
    id: 'disabled-group',
    describe: 'disabled disables every item',
    props: { attrs: named, extra: { disabled: true } },
    expect: { queries: [{ role: 'radio', name: 'List', props: { disabled: true } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-segmented', 'custom'] },
  },
];

export const segmentedControlContract = defineContract({
  name: 'SegmentedControl',
  names: { vue: 'TSegmentedControl', react: 'SegmentedControl' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/radio/',
  anatomy: ['root', 'item', 'input', 'label'],
  props: [
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'name', type: 'string' },
    {
      name: 'size',
      type: 'enum',
      values: segmentedControlVariants.config.variants.size,
      default: 'md',
    },
    { name: 'block', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
  ],
  cases,
});
