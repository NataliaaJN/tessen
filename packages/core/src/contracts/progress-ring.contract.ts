import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const progressRingVariants = defineVariants({
  base: 't-progress-ring',
  variants: {},
  defaults: {},
});

export type ProgressRingVariantProps = NonNullable<Parameters<typeof progressRingVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-progress-ring'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'is a progressbar with its value',
    props: {},
    expect: {
      queries: [{ role: 'progressbar', name: 'Upload', attrs: { 'aria-valuenow': '68' } }],
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-progress-ring', 'custom'] },
  },
];

export const progressRingContract = defineContract({
  name: 'ProgressRing',
  names: { vue: 'TProgressRing', react: 'ProgressRing' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'value', type: 'string', required: true },
    { name: 'label', type: 'string', required: true },
  ],
  cases,
});
