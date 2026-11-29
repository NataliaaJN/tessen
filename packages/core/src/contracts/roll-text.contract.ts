import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const rollTextVariants = defineVariants({
  base: 't-roll-text',
  variants: {},
  defaults: {},
});

export type RollTextVariantProps = NonNullable<Parameters<typeof rollTextVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-roll-text'], tag: 'span', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'keeps the whole text readable',
    props: {},
    expect: { within: { '.t-roll-text__text': { text: 'Explore' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-roll-text', 'custom'] },
  },
];

export const rollTextContract = defineContract({
  name: 'RollText',
  names: { vue: 'TRollText', react: 'RollText' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [{ name: 'text', type: 'string', required: true }],
  cases,
});
