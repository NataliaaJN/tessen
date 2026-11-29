import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const textRepelVariants = defineVariants({
  base: 't-text-repel',
  variants: {},
  defaults: {},
});

export type TextRepelVariantProps = NonNullable<Parameters<typeof textRepelVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-text-repel'], tag: 'span', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'keeps the whole text readable',
    props: {},
    expect: { within: { '.t-text-repel__text': { text: 'Keep your distance' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-text-repel', 'custom'] },
  },
];

export const textRepelContract = defineContract({
  name: 'TextRepel',
  names: { vue: 'TTextRepel', react: 'TextRepel' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'text', type: 'string', required: true },
    { name: 'strength', type: 'string' },
  ],
  cases,
});
