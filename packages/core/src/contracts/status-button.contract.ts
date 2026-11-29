import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const statusButtonVariants = defineVariants({
  base: 't-status-button',
  variants: { status: ['idle', 'loading', 'success', 'error'] },
  defaults: { status: 'idle' },
});

export type StatusButtonVariantProps = NonNullable<Parameters<typeof statusButtonVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Publish' },
    expect: { classes: ['t-status-button'], attrs: { 'data-status': 'idle' } },
  },
  {
    id: 'behaviour',
    describe: 'never submits a form implicitly',
    props: {},
    expect: { attrs: { type: 'button' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Publish', class: 'custom' },
    expect: { classes: ['t-status-button', 'custom'] },
  },
];

export const statusButtonContract = defineContract({
  name: 'StatusButton',
  names: { vue: 'TStatusButton', react: 'StatusButton' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    {
      name: 'status',
      type: 'enum',
      values: statusButtonVariants.config.variants.status,
      default: 'idle',
    },
    { name: 'loadingLabel', type: 'string' },
    { name: 'successLabel', type: 'string' },
    { name: 'errorLabel', type: 'string' },
  ],
  cases,
});
