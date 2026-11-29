import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const borderBeamVariants = defineVariants({
  base: 't-border-beam',
  variants: {},
  defaults: {},
});

export type BorderBeamVariantProps = NonNullable<Parameters<typeof borderBeamVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Something is happening here.' },
    expect: { classes: ['t-border-beam'], tag: 'div', attrs: {} },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Something is happening here.', class: 'custom' },
    expect: { classes: ['t-border-beam', 'custom'] },
  },
];

export const borderBeamContract = defineContract({
  name: 'BorderBeam',
  names: { vue: 'TBorderBeam', react: 'BorderBeam' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [],
  cases,
});
