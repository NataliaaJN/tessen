import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const otpInputVariants = defineVariants({
  base: 't-otp',
  variants: { size: ['md', 'sm', 'lg'], invalid: 'boolean' },
  defaults: { size: 'md', invalid: false },
});

export type OtpInputVariantProps = NonNullable<Parameters<typeof otpInputVariants>[0]>;

export type OtpType = 'numeric' | 'text';

/** Drops what a code of this type cannot contain (spaces always). */
export const otpClean = (text: string, type: OtpType): string =>
  text.replace(type === 'numeric' ? /\D/g : /[^\p{L}\p{N}]/gu, '');

/**
 * Writes `typed` into `value` starting at box `index` (a paste fills the following boxes).
 * A code has no holes, so writing past the end appends. Returns the new value and the box to focus.
 */
export function otpWrite(
  value: string,
  index: number,
  typed: string,
  length: number,
): { value: string; focus: number } {
  const at = Math.min(index, value.length);
  const next = (value.slice(0, at) + typed + value.slice(at + typed.length)).slice(0, length);
  return { value: next, focus: Math.min(at + typed.length, length - 1) };
}

/** Removes the character at `index` (or the one before it when that box is empty). */
export function otpErase(value: string, index: number): { value: string; focus: number } {
  const at = index < value.length ? index : value.length - 1;
  if (at < 0) return { value, focus: 0 };
  return { value: value.slice(0, at) + value.slice(at + 1), focus: at };
}

const named = { 'aria-label': 'Code' };
const box = (n: number) => `.t-otp__box:nth-child(${n})`;
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a named group of six one-character boxes',
    props: { attrs: named },
    expect: {
      role: 'group',
      name: 'Code',
      classes: ['t-otp'],
      attrs: { 'data-size': 'md' },
      queries: [
        { role: 'textbox', name: 'Character 1 of 6' },
        { role: 'textbox', name: 'Character 6 of 6' },
      ],
    },
  },
  {
    id: 'type',
    describe: 'typing fills a box and moves to the next one',
    props: { attrs: named, extra: { length: 4 } },
    steps: [{ do: 'type', text: '12', target: box(1) }],
    expect: {
      emitted: ['1', '12'],
      within: { [box(3)]: { focused: true } },
      queries: [{ role: 'textbox', name: 'Character 2 of 4', props: { value: '2' } }],
    },
  },
  {
    id: 'numeric',
    describe: 'a numeric code ignores letters',
    props: { attrs: named },
    steps: [{ do: 'type', text: 'a', target: box(1) }],
    expect: {
      emitted: [],
      queries: [{ role: 'textbox', name: 'Character 1 of 6', props: { value: '' } }],
    },
  },
  {
    id: 'backspace',
    describe: 'Backspace erases the previous character when the box is empty',
    props: { attrs: named, extra: { defaultValue: '12', length: 4 } },
    steps: [{ do: 'key', key: 'Backspace', target: box(3) }],
    expect: { emitted: ['1'], within: { [box(2)]: { focused: true } } },
  },
  {
    id: 'mask',
    describe: 'mask hides the characters',
    props: { attrs: named, extra: { mask: true } },
    expect: { within: { [box(1)]: { attrs: { type: 'password' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-otp', 'custom'] },
  },
];

export const otpInputContract = defineContract({
  name: 'OtpInput',
  names: { vue: 'TOtpInput', react: 'OtpInput' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/',
  anatomy: ['root', 'box'],
  props: [
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'length', type: 'string', default: '6' },
    { name: 'type', type: 'enum', values: ['numeric', 'text'], default: 'numeric' },
    { name: 'name', type: 'string' },
    { name: 'size', type: 'enum', values: otpInputVariants.config.variants.size, default: 'md' },
    { name: 'mask', type: 'boolean', default: false },
    { name: 'invalid', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
    { name: 'boxLabel', type: 'string', default: 'Character {index} of {length}' },
  ],
  cases,
});
