import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const logoCarouselVariants = defineVariants({
  base: 't-logo-carousel',
  variants: {},
  defaults: {},
});

export type LogoCarouselVariantProps = NonNullable<Parameters<typeof logoCarouselVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-logo-carousel'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'lists every name for assistive technology',
    props: {},
    expect: {
      within: { '.t-logo-carousel__text': { text: 'Vue, React, Tokens, Themes, Motion, Access' } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-logo-carousel', 'custom'] },
  },
];

export const logoCarouselContract = defineContract({
  name: 'LogoCarousel',
  names: { vue: 'TLogoCarousel', react: 'LogoCarousel' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'columns', type: 'string' },
    { name: 'interval', type: 'string' },
    { name: 'paused', type: 'boolean', default: false },
  ],
  cases,
});
