import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const loaderVariants = defineVariants({
  base: 't-loader',
  variants: { variant: ['dots', 'bars', 'orbit'] },
  defaults: { variant: 'dots' },
});

export type LoaderVariantProps = NonNullable<Parameters<typeof loaderVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-loader'], tag: 'span', attrs: { 'data-variant': 'dots' } },
  },
  {
    id: 'behaviour',
    describe: 'is a named status',
    props: {},
    expect: { attrs: { role: 'status', 'aria-label': 'Preparing' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-loader', 'custom'] },
  },
];

export const loaderContract = defineContract({
  name: 'Loader',
  names: { vue: 'TLoader', react: 'Loader' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    {
      name: 'variant',
      type: 'enum',
      values: loaderVariants.config.variants.variant,
      default: 'dots',
    },
    { name: 'label', type: 'string' },
  ],
  cases,
});
