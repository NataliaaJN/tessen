import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const progressCarouselVariants = defineVariants({
  base: 't-progress-carousel',
  variants: {},
  defaults: {},
});

export type ProgressCarouselVariantProps = NonNullable<
  Parameters<typeof progressCarouselVariants>[0]
>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-progress-carousel'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a tab shows its slide',
    props: {},
    steps: [{ do: 'click', target: '.t-progress-carousel__tab:nth-child(2)' }],
    expect: {
      within: { '.t-progress-carousel__slide:nth-child(2)': { attrs: { 'data-active': '' } } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-progress-carousel', 'custom'] },
  },
];

export const progressCarouselContract = defineContract({
  name: 'ProgressCarousel',
  names: { vue: 'TProgressCarousel', react: 'ProgressCarousel' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'label', type: 'string' },
    { name: 'pauseLabel', type: 'string' },
    { name: 'playLabel', type: 'string' },
  ],
  cases,
});
