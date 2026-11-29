import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const crossingListVariants = defineVariants({
  base: 't-crossing-list',
  variants: {},
  defaults: {},
});

export type CrossingListVariantProps = NonNullable<Parameters<typeof crossingListVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-crossing-list'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a task crosses to the done side',
    props: {},
    steps: [{ do: 'click', target: '.t-crossing-list__item' }],
    expect: {
      within: { '.t-crossing-list__column[data-done] [data-travel="one"]': { present: true } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-crossing-list', 'custom'] },
  },
];

export const crossingListContract = defineContract({
  name: 'CrossingList',
  names: { vue: 'TCrossingList', react: 'CrossingList' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'todoLabel', type: 'string' },
    { name: 'doneLabel', type: 'string' },
  ],
  cases,
});
