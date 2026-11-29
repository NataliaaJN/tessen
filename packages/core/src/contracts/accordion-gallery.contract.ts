import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const accordionGalleryVariants = defineVariants({
  base: 't-accordion-gallery',
  variants: {},
  defaults: {},
});

export type AccordionGalleryVariantProps = NonNullable<
  Parameters<typeof accordionGalleryVariants>[0]
>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-accordion-gallery'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a panel opens when chosen',
    props: {},
    steps: [{ do: 'click', target: '.t-accordion-gallery__item:nth-child(2) button' }],
    expect: { queries: [{ role: 'button', name: 'Two', attrs: { 'aria-pressed': 'true' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-accordion-gallery', 'custom'] },
  },
];

export const accordionGalleryContract = defineContract({
  name: 'AccordionGallery',
  names: { vue: 'TAccordionGallery', react: 'AccordionGallery' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'defaultValue', type: 'string' },
  ],
  cases,
});
