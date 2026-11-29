import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const holdButtonVariants = defineVariants({
  base: 't-hold-button',
  variants: { tone: ['default', 'danger'], size: ['md', 'sm', 'lg'] },
  defaults: { tone: 'default', size: 'md' },
});

export type HoldButtonVariantProps = NonNullable<Parameters<typeof holdButtonVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is an idle button that never submits a form implicitly',
    props: { label: 'Delete' },
    expect: {
      role: 'button',
      name: 'Delete',
      classes: ['t-hold-button'],
      attrs: { type: 'button', 'data-tone': 'default', 'data-size': 'md', 'data-state': 'idle' },
    },
  },
  {
    id: 'short-click',
    describe: 'a short click does not confirm',
    props: { label: 'Delete' },
    steps: [{ do: 'click' }],
    expect: { attrs: { 'data-state': 'idle' } },
  },
  {
    id: 'variants-reflect-attrs',
    describe: 'tone and size become data attributes',
    props: { label: 'Delete', size: 'lg', extra: { tone: 'danger' } },
    expect: { attrs: { 'data-tone': 'danger', 'data-size': 'lg' } },
  },
  {
    id: 'disabled',
    describe: 'disabled disables the button',
    props: { label: 'Delete', disabled: true },
    expect: { attrs: { disabled: '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Delete', class: 'custom' },
    expect: { classes: ['t-hold-button', 'custom'] },
  },
];

export const holdButtonContract = defineContract({
  name: 'HoldButton',
  names: { vue: 'THoldButton', react: 'HoldButton' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
  anatomy: ['root', 'label', 'fill'],
  props: [
    {
      name: 'tone',
      type: 'enum',
      values: holdButtonVariants.config.variants.tone,
      default: 'default',
    },
    { name: 'size', type: 'enum', values: holdButtonVariants.config.variants.size, default: 'md' },
    { name: 'duration', type: 'string' },
    { name: 'disabled', type: 'boolean', default: false },
  ],
  cases,
});
