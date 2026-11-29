import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const coverflowVariants = defineVariants({
  base: 't-coverflow',
  variants: {},
  defaults: {},
});

export type CoverflowVariantProps = NonNullable<Parameters<typeof coverflowVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-coverflow'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'next brings the following cover forward',
    props: {},
    steps: [{ do: 'click', target: '.t-coverflow__next' }],
    expect: {
      within: { '.t-coverflow__slide:nth-child(2) button': { attrs: { 'aria-current': 'true' } } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-coverflow', 'custom'] },
  },
];

export const coverflowContract = defineContract({
  name: 'Coverflow',
  names: { vue: 'TCoverflow', react: 'Coverflow' },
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
