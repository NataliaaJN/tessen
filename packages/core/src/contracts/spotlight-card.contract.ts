import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const spotlightCardVariants = defineVariants({
  base: 't-spotlight-card',
  variants: { tilt: 'boolean' },
  defaults: { tilt: false },
});

export type SpotlightCardVariantProps = NonNullable<Parameters<typeof spotlightCardVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a div with its content and a decorative light',
    props: { label: 'x' },
    expect: {
      tag: 'div',
      text: 'x',
      classes: ['t-spotlight-card'],
      attrs: { 'data-tilt': null },
      within: { '.t-spotlight-card__light': { attrs: { 'aria-hidden': 'true' } } },
    },
  },
  {
    id: 'variants-reflect-attrs',
    describe: 'tilt becomes a data attribute',
    props: { label: 'x', extra: { tilt: true } },
    expect: { attrs: { 'data-tilt': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'x', class: 'custom' },
    expect: { classes: ['t-spotlight-card', 'custom'] },
  },
];

export const spotlightCardContract = defineContract({
  name: 'SpotlightCard',
  names: { vue: 'TSpotlightCard', react: 'SpotlightCard' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root', 'light'],
  props: [{ name: 'tilt', type: 'boolean', default: false }],
  cases,
});
