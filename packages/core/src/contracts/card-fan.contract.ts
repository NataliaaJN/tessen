import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const cardFanVariants = defineVariants({
  base: 't-card-fan',
  variants: {},
  defaults: {},
});

export type CardFanVariantProps = NonNullable<Parameters<typeof cardFanVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { attrs: { 'aria-label': 'Hand' } },
    expect: { classes: ['t-card-fan'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'clicking a card selects it',
    props: { attrs: { 'aria-label': 'Hand' } },
    steps: [{ do: 'click', target: '.t-card-fan button:nth-child(2)' }],
    expect: { queries: [{ role: 'button', name: 'Form', attrs: { 'aria-pressed': 'true' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: { 'aria-label': 'Hand' }, class: 'custom' },
    expect: { classes: ['t-card-fan', 'custom'] },
  },
];

export const cardFanContract = defineContract({
  name: 'CardFan',
  names: { vue: 'TCardFan', react: 'CardFan' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
  ],
  cases,
});
