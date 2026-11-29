import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const burstVariants = defineVariants({
  base: 't-burst',
  variants: {},
  defaults: {},
});

export type BurstVariantProps = NonNullable<Parameters<typeof burstVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Celebrate' },
    expect: { classes: ['t-burst'], tag: 'span', attrs: {} },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Celebrate', class: 'custom' },
    expect: { classes: ['t-burst', 'custom'] },
  },
];

export const burstContract = defineContract({
  name: 'Burst',
  names: { vue: 'TBurst', react: 'Burst' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [],
  cases,
});
