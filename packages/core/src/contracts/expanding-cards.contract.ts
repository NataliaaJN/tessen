import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const expandingCardsVariants = defineVariants({
  base: 't-expanding-cards',
  variants: {},
  defaults: {},
});

export type ExpandingCardsVariantProps = NonNullable<Parameters<typeof expandingCardsVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-expanding-cards'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a card opens its detail',
    props: {},
    steps: [{ do: 'click', target: '.t-expanding-cards__card' }],
    expect: { within: { '.t-expanding-cards__detail': { present: true } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-expanding-cards', 'custom'] },
  },
];

export const expandingCardsContract = defineContract({
  name: 'ExpandingCards',
  names: { vue: 'TExpandingCards', react: 'ExpandingCards' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'closeLabel', type: 'string' },
  ],
  cases,
});
