import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const foilVariants = defineVariants({
  base: 't-foil',
  variants: {},
  defaults: {},
});

export type FoilVariantProps = NonNullable<Parameters<typeof foilVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Collector edition' },
    expect: { classes: ['t-foil'], tag: 'div', attrs: {} },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Collector edition', class: 'custom' },
    expect: { classes: ['t-foil', 'custom'] },
  },
];

export const foilContract = defineContract({
  name: 'Foil',
  names: { vue: 'TFoil', react: 'Foil' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [],
  cases,
});
