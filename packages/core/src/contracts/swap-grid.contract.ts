import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const swapGridVariants = defineVariants({
  base: 't-swap-grid',
  variants: {},
  defaults: {},
});

export type SwapGridVariantProps = NonNullable<Parameters<typeof swapGridVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-swap-grid'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'choosing two pieces exchanges them',
    props: {},
    steps: [
      { do: 'click', target: '.t-swap-grid__item:nth-child(1) button' },
      { do: 'click', target: '.t-swap-grid__item:nth-child(3) button' },
    ],
    expect: { within: { '.t-swap-grid__item:nth-child(1)': { attrs: { 'data-value': 'three' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-swap-grid', 'custom'] },
  },
];

export const swapGridContract = defineContract({
  name: 'SwapGrid',
  names: { vue: 'TSwapGrid', react: 'SwapGrid' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'label', type: 'string' },
  ],
  cases,
});
