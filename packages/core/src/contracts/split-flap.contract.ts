import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const splitFlapVariants = defineVariants({
  base: 't-split-flap',
  variants: {},
  defaults: {},
});

export type SplitFlapVariantProps = NonNullable<Parameters<typeof splitFlapVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-split-flap'], attrs: {} },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-split-flap', 'custom'] },
  },
];

export const splitFlapContract = defineContract({
  name: 'SplitFlap',
  names: { vue: 'TSplitFlap', react: 'SplitFlap' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [{ name: 'text', type: 'string', required: true }],
  cases,
});
