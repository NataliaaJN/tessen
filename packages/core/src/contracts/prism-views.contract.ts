import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const prismViewsVariants = defineVariants({
  base: 't-prism-views',
  variants: {},
  defaults: {},
});

export type PrismViewsVariantProps = NonNullable<Parameters<typeof prismViewsVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-prism-views'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a button turns the prism to its view',
    props: {},
    steps: [{ do: 'click', target: '.t-prism-views__tab:nth-child(2)' }],
    expect: { queries: [{ role: 'button', name: 'Two', attrs: { 'aria-pressed': 'true' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-prism-views', 'custom'] },
  },
];

export const prismViewsContract = defineContract({
  name: 'PrismViews',
  names: { vue: 'TPrismViews', react: 'PrismViews' },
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
