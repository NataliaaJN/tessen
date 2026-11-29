import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const stackingCardsVariants = defineVariants({
  base: 't-stacking-cards',
  variants: {},
  defaults: {},
});

export type StackingCardsVariantProps = NonNullable<Parameters<typeof stackingCardsVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-stacking-cards'], attrs: {} },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-stacking-cards', 'custom'] },
  },
];

export const stackingCardsContract = defineContract({
  name: 'StackingCards',
  names: { vue: 'TStackingCards', react: 'StackingCards' },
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
