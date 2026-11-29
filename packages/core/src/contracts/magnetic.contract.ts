import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const magneticVariants = defineVariants({
  base: 't-magnetic',
  variants: {},
  defaults: {},
});

export type MagneticVariantProps = NonNullable<Parameters<typeof magneticVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Come closer' },
    expect: { classes: ['t-magnetic'], tag: 'span', attrs: {} },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Come closer', class: 'custom' },
    expect: { classes: ['t-magnetic', 'custom'] },
  },
];

export const magneticContract = defineContract({
  name: 'Magnetic',
  names: { vue: 'TMagnetic', react: 'Magnetic' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [],
  cases,
});
