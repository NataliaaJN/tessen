import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const slideshowVariants = defineVariants({
  base: 't-slideshow',
  variants: {},
  defaults: {},
});

export type SlideshowVariantProps = NonNullable<Parameters<typeof slideshowVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { attrs: { 'aria-label': 'Steps' } },
    expect: { classes: ['t-slideshow'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the next button shows the following slide',
    props: { attrs: { 'aria-label': 'Steps' } },
    steps: [{ do: 'click', target: '.t-slideshow__controls button:last-child' }],
    expect: {
      within: {
        '.t-slideshow__slide[data-state="active"] .t-slideshow__title': { text: 'Organise' },
      },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: { 'aria-label': 'Steps' }, class: 'custom' },
    expect: { classes: ['t-slideshow', 'custom'] },
  },
];

export const slideshowContract = defineContract({
  name: 'Slideshow',
  names: { vue: 'TSlideshow', react: 'Slideshow' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'previousLabel', type: 'string' },
    { name: 'nextLabel', type: 'string' },
  ],
  cases,
});
