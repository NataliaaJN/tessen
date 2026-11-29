import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const radialGalleryVariants = defineVariants({
  base: 't-radial-gallery',
  variants: {},
  defaults: {},
});

export type RadialGalleryVariantProps = NonNullable<Parameters<typeof radialGalleryVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { attrs: { 'aria-label': 'Gallery' } },
    expect: { classes: ['t-radial-gallery'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'clicking a piece selects it',
    props: { attrs: { 'aria-label': 'Gallery' } },
    steps: [{ do: 'click', target: '.t-radial-gallery__item:nth-child(2)' }],
    expect: { queries: [{ role: 'button', name: 'Form', attrs: { 'aria-pressed': 'true' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: { 'aria-label': 'Gallery' }, class: 'custom' },
    expect: { classes: ['t-radial-gallery', 'custom'] },
  },
];

export const radialGalleryContract = defineContract({
  name: 'RadialGallery',
  names: { vue: 'TRadialGallery', react: 'RadialGallery' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
  ],
  cases,
});
