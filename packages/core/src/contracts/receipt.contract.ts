import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const receiptVariants = defineVariants({
  base: 't-receipt',
  variants: {},
  defaults: {},
});

export type ReceiptVariantProps = NonNullable<Parameters<typeof receiptVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-receipt'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'shows its title',
    props: {},
    expect: { within: { '.t-receipt__title': { text: 'Receipt' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-receipt', 'custom'] },
  },
];

export const receiptContract = defineContract({
  name: 'Receipt',
  names: { vue: 'TReceipt', react: 'Receipt' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'title', type: 'string', required: true },
    { name: 'items', type: 'string', required: true },
    { name: 'open', type: 'boolean', default: false },
  ],
  cases,
});
