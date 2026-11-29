import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const cardDeckVariants = defineVariants({
  base: 't-card-deck',
  variants: {},
  defaults: {},
});

export type CardDeckVariantProps = NonNullable<Parameters<typeof cardDeckVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-card-deck'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the next button sends the top card to the back',
    props: {},
    steps: [{ do: 'click', target: '.t-card-deck__next' }],
    expect: {
      within: {
        '.t-card-deck__card:nth-child(1)': { attrs: { 'aria-hidden': 'true' } },
        '.t-card-deck__card:nth-child(2)': { attrs: { 'aria-hidden': null } },
      },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-card-deck', 'custom'] },
  },
];

export const cardDeckContract = defineContract({
  name: 'CardDeck',
  names: { vue: 'TCardDeck', react: 'CardDeck' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'nextLabel', type: 'string' },
    { name: 'previousLabel', type: 'string' },
  ],
  cases,
});
