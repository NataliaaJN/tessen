import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const compareSliderVariants = defineVariants({
  base: 't-compare-slider',
  variants: {},
  defaults: {},
});

export type CompareSliderVariantProps = NonNullable<Parameters<typeof compareSliderVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-compare-slider'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the handle is a named slider',
    props: {},
    expect: { queries: [{ role: 'slider', name: 'Compare' }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-compare-slider', 'custom'] },
  },
];

export const compareSliderContract = defineContract({
  name: 'CompareSlider',
  names: { vue: 'TCompareSlider', react: 'CompareSlider' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'defaultValue', type: 'string' },
    { name: 'label', type: 'string' },
  ],
  cases,
});
