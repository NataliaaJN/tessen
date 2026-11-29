import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const wavyTextVariants = defineVariants({
  base: 't-wavy-text',
  variants: {},
  defaults: {},
});

export type WavyTextVariantProps = NonNullable<Parameters<typeof wavyTextVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-wavy-text'], tag: 'span', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'keeps the whole text readable',
    props: {},
    expect: { within: { '.t-wavy-text__text': { text: 'Loading ideas' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-wavy-text', 'custom'] },
  },
];

export const wavyTextContract = defineContract({
  name: 'WavyText',
  names: { vue: 'TWavyText', react: 'WavyText' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [{ name: 'text', type: 'string', required: true }],
  cases,
});
