import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const odometerVariants = defineVariants({
  base: 't-odometer',
  variants: {},
  defaults: {},
});

export type OdometerVariantProps = NonNullable<Parameters<typeof odometerVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-odometer'], tag: 'span', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'hides the rolling digits from assistive technology',
    props: {},
    expect: { within: { '.t-odometer__digits': { attrs: { 'aria-hidden': 'true' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-odometer', 'custom'] },
  },
];

export const odometerContract = defineContract({
  name: 'Odometer',
  names: { vue: 'TOdometer', react: 'Odometer' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'value', type: 'string', required: true },
    { name: 'decimals', type: 'string' },
    { name: 'locale', type: 'string' },
  ],
  cases,
});
