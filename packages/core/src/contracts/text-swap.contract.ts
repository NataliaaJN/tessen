import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const textSwapVariants = defineVariants({
  base: 't-text-swap',
  variants: {},
  defaults: {},
});

export type TextSwapVariantProps = NonNullable<Parameters<typeof textSwapVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-text-swap'], tag: 'span', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'keeps every word readable by assistive technology',
    props: {},
    expect: { within: { '.t-text-swap__text': { text: 'faster, calmer, clearer' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-text-swap', 'custom'] },
  },
];

export const textSwapContract = defineContract({
  name: 'TextSwap',
  names: { vue: 'TTextSwap', react: 'TextSwap' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'words', type: 'string', required: true },
    { name: 'interval', type: 'string' },
    { name: 'paused', type: 'boolean', default: false },
  ],
  cases,
});
