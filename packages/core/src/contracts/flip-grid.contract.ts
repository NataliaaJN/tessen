import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const flipGridVariants = defineVariants({
  base: 't-flip-grid',
  variants: {},
  defaults: {},
});

export type FlipGridVariantProps = NonNullable<Parameters<typeof flipGridVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-flip-grid'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a filter button selects its group',
    props: {},
    steps: [{ do: 'click', target: '.t-flip-grid__filter:nth-child(3)' }],
    expect: { queries: [{ role: 'button', name: 'Form', attrs: { 'aria-pressed': 'true' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-flip-grid', 'custom'] },
  },
];

export const flipGridContract = defineContract({
  name: 'FlipGrid',
  names: { vue: 'TFlipGrid', react: 'FlipGrid' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'allLabel', type: 'string' },
    { name: 'columnOptions', type: 'string' },
    { name: 'columnsLabel', type: 'string' },
  ],
  cases,
});
