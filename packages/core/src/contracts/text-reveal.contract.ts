import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const textRevealVariants = defineVariants({
  base: 't-text-reveal',
  variants: { effect: ['rise', 'blur'] },
  defaults: { effect: 'rise' },
});

export type TextRevealVariantProps = NonNullable<Parameters<typeof textRevealVariants>[0]>;

const text = 'Less but better';

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe:
      'keeps the whole text readable and hides the animated words from assistive technology',
    props: { extra: { text } },
    expect: {
      tag: 'span',
      classes: ['t-text-reveal'],
      attrs: { 'data-effect': 'rise' },
      within: {
        '.t-text-reveal__text': { text },
        '.t-text-reveal__words': { attrs: { 'aria-hidden': 'true' } },
      },
    },
  },
  {
    id: 'variants-reflect-attrs',
    describe: 'effect becomes a data attribute',
    props: { extra: { text, effect: 'blur' } },
    expect: { attrs: { 'data-effect': 'blur' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { extra: { text }, class: 'custom' },
    expect: { classes: ['t-text-reveal', 'custom'] },
  },
];

export const textRevealContract = defineContract({
  name: 'TextReveal',
  names: { vue: 'TTextReveal', react: 'TextReveal' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root', 'text', 'words', 'mask', 'word'],
  props: [
    { name: 'text', type: 'string', required: true },
    {
      name: 'effect',
      type: 'enum',
      values: textRevealVariants.config.variants.effect,
      default: 'rise',
    },
  ],
  cases,
});
