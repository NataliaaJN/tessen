import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const fieldsetVariants = defineVariants({
  base: 't-fieldset',
  variants: { variant: ['outline', 'plain'] },
  defaults: { variant: 'outline' },
});

export type FieldsetVariantProps = NonNullable<Parameters<typeof fieldsetVariants>[0]>;

const props = { extra: { legend: 'Address' } };
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a native fieldset named by its legend',
    props: { ...props, label: 'x' },
    expect: {
      tag: 'fieldset',
      role: 'group',
      name: 'Address',
      classes: ['t-fieldset'],
      attrs: { 'data-variant': 'outline' },
      within: { '.t-fieldset__legend': { text: 'Address' } },
    },
  },
  {
    id: 'disabled',
    describe: 'disabled disables the whole group natively',
    props: { extra: { legend: 'Address', disabled: true } },
    expect: { attrs: { disabled: '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { ...props, class: 'custom' },
    expect: { classes: ['t-fieldset', 'custom'] },
  },
];

export const fieldsetContract = defineContract({
  name: 'Fieldset',
  names: { vue: 'TFieldset', react: 'Fieldset' },
  category: 'forms',
  tier: 'T1',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/tutorials/forms/grouping/',
  anatomy: ['root', 'legend'],
  props: [
    { name: 'legend', type: 'string', required: true },
    {
      name: 'variant',
      type: 'enum',
      values: fieldsetVariants.config.variants.variant,
      default: 'outline',
    },
    { name: 'disabled', type: 'boolean', default: false },
  ],
  cases,
});
