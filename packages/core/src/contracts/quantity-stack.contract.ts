import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const quantityStackVariants = defineVariants({
  base: 't-quantity-stack',
  variants: {},
  defaults: {},
});

export type QuantityStackVariantProps = NonNullable<Parameters<typeof quantityStackVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-quantity-stack'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'adding one raises the quantity',
    props: {},
    steps: [{ do: 'click', target: '.t-quantity-stack__add' }],
    expect: { within: { '.t-quantity-stack output': { text: '2' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-quantity-stack', 'custom'] },
  },
];

export const quantityStackContract = defineContract({
  name: 'QuantityStack',
  names: { vue: 'TQuantityStack', react: 'QuantityStack' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'label', type: 'string', required: true },
    { name: 'currency', type: 'string' },
    { name: 'locale', type: 'string' },
    { name: 'summaryLabel', type: 'string' },
    { name: 'orderLabel', type: 'string' },
    { name: 'addLabel', type: 'string' },
    { name: 'removeLabel', type: 'string' },
  ],
  cases,
});
