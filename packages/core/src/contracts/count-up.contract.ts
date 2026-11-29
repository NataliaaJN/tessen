import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const countUpVariants = defineVariants({
  base: 't-count-up',
  variants: {},
  defaults: {},
});

export type CountUpVariantProps = NonNullable<Parameters<typeof countUpVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'exposes the final formatted value, not the intermediate ones',
    props: { extra: { value: 12500, locale: 'en-US' } },
    expect: {
      tag: 'span',
      classes: ['t-count-up'],
      within: {
        '.t-count-up__value': { text: '12,500' },
        '.t-count-up__ticker': { text: '12,500', attrs: { 'aria-hidden': 'true' } },
      },
    },
  },
  {
    id: 'decimals',
    describe: 'decimals fixes the number of fraction digits',
    props: { extra: { value: 4.5, decimals: 2, locale: 'en-US' } },
    expect: { within: { '.t-count-up__value': { text: '4.50' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { extra: { value: 1 }, class: 'custom' },
    expect: { classes: ['t-count-up', 'custom'] },
  },
];

export const countUpContract = defineContract({
  name: 'CountUp',
  names: { vue: 'TCountUp', react: 'CountUp' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root', 'value', 'ticker'],
  props: [
    { name: 'value', type: 'string', required: true },
    { name: 'from', type: 'string' },
    { name: 'duration', type: 'string' },
    { name: 'decimals', type: 'string' },
    { name: 'locale', type: 'string' },
  ],
  cases,
});
