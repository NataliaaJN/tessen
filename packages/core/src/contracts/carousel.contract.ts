import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const carouselVariants = defineVariants({
  base: 't-carousel',
  variants: {},
  defaults: {},
});

export type CarouselVariantProps = NonNullable<Parameters<typeof carouselVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-carousel'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'next marks the following slide',
    props: {},
    steps: [{ do: 'click', target: '.t-carousel__next' }],
    expect: { within: { '.t-carousel__slide:nth-child(2)': { attrs: { 'data-active': '' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-carousel', 'custom'] },
  },
];

export const carouselContract = defineContract({
  name: 'Carousel',
  names: { vue: 'TCarousel', react: 'Carousel' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'label', type: 'string' },
    { name: 'previousLabel', type: 'string' },
    { name: 'nextLabel', type: 'string' },
  ],
  cases,
});
