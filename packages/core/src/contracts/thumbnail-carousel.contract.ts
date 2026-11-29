import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const thumbnailCarouselVariants = defineVariants({
  base: 't-thumbnail-carousel',
  variants: {},
  defaults: {},
});

export type ThumbnailCarouselVariantProps = NonNullable<
  Parameters<typeof thumbnailCarouselVariants>[0]
>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-thumbnail-carousel'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a thumbnail shows its slide',
    props: {},
    steps: [{ do: 'click', target: '.t-thumbnail-carousel__thumb:nth-of-type(2)' }],
    expect: { queries: [{ role: 'button', name: 'Two', attrs: { 'aria-pressed': 'true' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-thumbnail-carousel', 'custom'] },
  },
];

export const thumbnailCarouselContract = defineContract({
  name: 'ThumbnailCarousel',
  names: { vue: 'TThumbnailCarousel', react: 'ThumbnailCarousel' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'label', type: 'string' },
  ],
  cases,
});
