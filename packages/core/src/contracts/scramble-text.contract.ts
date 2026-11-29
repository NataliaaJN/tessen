import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const scrambleTextVariants = defineVariants({
  base: 't-scramble-text',
  variants: {},
  defaults: {},
});

export type ScrambleTextVariantProps = NonNullable<Parameters<typeof scrambleTextVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-scramble-text'], tag: 'span', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'keeps the final text readable from the start',
    props: {},
    expect: { within: { '.t-scramble-text__text': { text: 'ACCESS GRANTED' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-scramble-text', 'custom'] },
  },
];

export const scrambleTextContract = defineContract({
  name: 'ScrambleText',
  names: { vue: 'TScrambleText', react: 'ScrambleText' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'text', type: 'string', required: true },
    { name: 'duration', type: 'string' },
  ],
  cases,
});
