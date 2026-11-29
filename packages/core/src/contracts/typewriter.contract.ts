import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const typewriterVariants = defineVariants({
  base: 't-typewriter',
  variants: {},
  defaults: {},
});

export type TypewriterVariantProps = NonNullable<Parameters<typeof typewriterVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-typewriter'], tag: 'span', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'keeps the whole text readable from the start',
    props: {},
    expect: { within: { '.t-typewriter__text': { text: 'Give an idea some room.' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-typewriter', 'custom'] },
  },
];

export const typewriterContract = defineContract({
  name: 'Typewriter',
  names: { vue: 'TTypewriter', react: 'Typewriter' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'text', type: 'string', required: true },
    { name: 'speed', type: 'string' },
  ],
  cases,
});
