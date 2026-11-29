import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const revealVariants = defineVariants({
  base: 't-reveal',
  variants: { effect: ['up', 'fade', 'scale', 'blur'], stagger: 'boolean' },
  defaults: { effect: 'up', stagger: false },
});

export type RevealVariantProps = NonNullable<Parameters<typeof revealVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a div with its content, visible without the browser APIs',
    props: { label: 'x' },
    expect: {
      tag: 'div',
      text: 'x',
      classes: ['t-reveal'],
      attrs: { 'data-effect': 'up', 'data-state': null },
    },
  },
  {
    id: 'variants-reflect-attrs',
    describe: 'effect and stagger become data attributes',
    props: { label: 'x', extra: { effect: 'blur', stagger: true } },
    expect: { attrs: { 'data-effect': 'blur', 'data-stagger': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'x', class: 'custom' },
    expect: { classes: ['t-reveal', 'custom'] },
  },
];

export const revealContract = defineContract({
  name: 'Reveal',
  names: { vue: 'TReveal', react: 'Reveal' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'effect', type: 'enum', values: revealVariants.config.variants.effect, default: 'up' },
    { name: 'stagger', type: 'boolean', default: false },
    { name: 'repeat', type: 'boolean', default: false },
  ],
  cases,
});
