import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const shimmerTextVariants = defineVariants({
  base: 't-shimmer-text',
  variants: { paused: 'boolean' },
  defaults: { paused: false },
});

export type ShimmerTextVariantProps = NonNullable<Parameters<typeof shimmerTextVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Preparing your workspace' },
    expect: { classes: ['t-shimmer-text'], tag: 'span', attrs: { 'data-paused': null } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Preparing your workspace', class: 'custom' },
    expect: { classes: ['t-shimmer-text', 'custom'] },
  },
];

export const shimmerTextContract = defineContract({
  name: 'ShimmerText',
  names: { vue: 'TShimmerText', react: 'ShimmerText' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [{ name: 'paused', type: 'boolean', default: false }],
  cases,
});
