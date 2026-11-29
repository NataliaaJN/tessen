import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const sortableListVariants = defineVariants({
  base: 't-sortable-list',
  variants: {},
  defaults: {},
});

export type SortableListVariantProps = NonNullable<Parameters<typeof sortableListVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-sortable-list'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a move button changes the order',
    props: {},
    steps: [{ do: 'click', target: '[aria-label="Move down: Design"]' }],
    expect: {
      within: { '.t-sortable-list__item:first-child .t-sortable-list__label': { text: 'Build' } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-sortable-list', 'custom'] },
  },
];

export const sortableListContract = defineContract({
  name: 'SortableList',
  names: { vue: 'TSortableList', react: 'SortableList' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'moveUpLabel', type: 'string' },
    { name: 'moveDownLabel', type: 'string' },
  ],
  cases,
});
