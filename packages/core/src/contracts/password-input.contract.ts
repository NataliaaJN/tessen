import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const passwordInputVariants = defineVariants({
  base: 't-password-input',
  variants: { size: ['md', 'sm', 'lg'], invalid: 'boolean' },
  defaults: { size: 'md', invalid: false },
});

export type PasswordInputVariantProps = NonNullable<Parameters<typeof passwordInputVariants>[0]>;

const named = { 'aria-label': 'Password' };
const toggle = '.t-password-input__toggle';
const control = '.t-password-input__control';
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'hides the text and offers an unpressed button that shows it',
    props: { attrs: named },
    expect: {
      classes: ['t-password-input'],
      attrs: { 'data-size': 'md' },
      within: { [control]: { attrs: { type: 'password', 'aria-label': 'Password' } } },
      queries: [{ role: 'button', name: 'Show password', attrs: { 'aria-pressed': 'false' } }],
    },
  },
  {
    id: 'reveal',
    describe: 'the button reveals the text and says it is pressed',
    props: { attrs: named },
    steps: [{ do: 'click', target: toggle }],
    expect: {
      within: {
        [control]: { attrs: { type: 'text' } },
        [toggle]: { attrs: { 'aria-pressed': 'true' } },
      },
    },
  },
  {
    id: 'typing',
    describe: 'reports what is typed',
    props: { attrs: named },
    steps: [{ do: 'type', text: 'ab', target: control }],
    expect: { emitted: ['a', 'ab'] },
  },
  {
    id: 'disabled',
    describe: 'disabled disables the field and the button',
    props: { attrs: named, extra: { disabled: true } },
    expect: { queries: [{ role: 'button', name: 'Show password', props: { disabled: true } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-password-input', 'custom'] },
  },
];

export const passwordInputContract = defineContract({
  name: 'PasswordInput',
  names: { vue: 'TPasswordInput', react: 'PasswordInput' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
  anatomy: ['root', 'control', 'toggle'],
  props: [
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    {
      name: 'size',
      type: 'enum',
      values: passwordInputVariants.config.variants.size,
      default: 'md',
    },
    { name: 'invalid', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
    { name: 'readOnly', type: 'boolean', default: false },
    { name: 'toggleLabel', type: 'string', default: 'Show password' },
  ],
  cases,
});
