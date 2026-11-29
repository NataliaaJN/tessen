import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const flipCardVariants = defineVariants({
  base: 't-flip-card',
  variants: { axis: ['y', 'x'] },
  defaults: { axis: 'y' },
});

export type FlipCardVariantProps = NonNullable<Parameters<typeof flipCardVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-flip-card'], attrs: { 'data-axis': 'y' } },
  },
  {
    id: 'behaviour',
    describe: 'the button turns the card',
    props: {},
    steps: [{ do: 'click', target: '.t-flip-card button' }],
    expect: { attrs: { 'data-flipped': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-flip-card', 'custom'] },
  },
];

export const flipCardContract = defineContract({
  name: 'FlipCard',
  names: { vue: 'TFlipCard', react: 'FlipCard' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'axis', type: 'enum', values: flipCardVariants.config.variants.axis, default: 'y' },
    { name: 'defaultFlipped', type: 'boolean', default: false },
    { name: 'flipLabel', type: 'string' },
  ],
  cases,
});
