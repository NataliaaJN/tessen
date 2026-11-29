import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const processRingVariants = defineVariants({
  base: 't-process-ring',
  variants: {},
  defaults: {},
});

export type ProcessRingVariantProps = NonNullable<Parameters<typeof processRingVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-process-ring'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'completing marks the stage',
    props: {},
    steps: [{ do: 'click', target: '.t-process-ring__action' }],
    expect: {
      within: { '.t-process-ring__stage:nth-child(1)': { attrs: { 'data-state': 'done' } } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-process-ring', 'custom'] },
  },
];

export const processRingContract = defineContract({
  name: 'ProcessRing',
  names: { vue: 'TProcessRing', react: 'ProcessRing' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'actionLabel', type: 'string' },
    { name: 'resetLabel', type: 'string' },
    { name: 'doneLabel', type: 'string' },
  ],
  cases,
});
