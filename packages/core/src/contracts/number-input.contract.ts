import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const numberInputVariants = defineVariants({
  base: 't-number-input',
  variants: { size: ['md', 'sm', 'lg'], invalid: 'boolean' },
  defaults: { size: 'md', invalid: false },
});

export type NumberInputVariantProps = NonNullable<Parameters<typeof numberInputVariants>[0]>;

/** Limits of a numeric value. Missing limits do not restrict. */
export interface NumberBounds {
  min?: number | undefined;
  max?: number | undefined;
}

export const clampNumber = (value: number, { min, max }: NumberBounds): number =>
  Math.min(max ?? Infinity, Math.max(min ?? -Infinity, value));

const decimals = (n: number): number => String(n).split('.')[1]?.length ?? 0;

/** One step up or down from `value` (from `min`, or 0, when empty), clamped, without float noise. */
export function stepNumber(
  value: number | null,
  direction: 1 | -1,
  step: number,
  bounds: NumberBounds,
): number {
  if (value === null) return clampNumber(bounds.min ?? 0, bounds);
  const precision = Math.max(decimals(value), decimals(step));
  return clampNumber(Number((value + direction * step).toFixed(precision)), bounds);
}

/** What the person typed: a number, `null` when empty, `undefined` while it is not a number yet. */
export function parseNumber(text: string): number | null | undefined {
  const clean = text.trim().replace(',', '.');
  if (clean === '') return null;
  const value = Number(clean);
  return Number.isFinite(value) ? value : undefined;
}

const named = { 'aria-label': 'Quantity' };
const input = '.t-number-input__control';
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is an empty spinbutton with decrease and increase buttons',
    props: { attrs: named },
    expect: {
      classes: ['t-number-input'],
      attrs: { 'data-size': 'md' },
      queries: [
        { role: 'spinbutton', name: 'Quantity', props: { value: '' } },
        { role: 'button', name: 'Decrease' },
        { role: 'button', name: 'Increase' },
      ],
    },
  },
  {
    id: 'increase',
    describe: 'the increase button adds one step and reports the number',
    props: { attrs: named, extra: { defaultValue: 2, step: 5 } },
    steps: [{ do: 'click', target: '[data-part="increment"]' }],
    expect: { emitted: ['7'], within: { [input]: { attrs: { 'aria-valuenow': '7' } } } },
  },
  {
    id: 'keyboard',
    describe: 'arrow keys step the value and stop at the limits',
    props: { attrs: named, extra: { defaultValue: 1, min: 0, max: 2 } },
    steps: [
      { do: 'key', key: 'ArrowUp', target: input },
      { do: 'key', key: 'ArrowUp' },
    ],
    expect: { emitted: ['2'], queries: [{ role: 'spinbutton', props: { value: '2' } }] },
  },
  {
    id: 'limits',
    describe: 'a button that cannot move the value is disabled',
    props: { attrs: named, extra: { defaultValue: 0, min: 0 } },
    expect: { queries: [{ role: 'button', name: 'Decrease', props: { disabled: true } }] },
  },
  {
    id: 'disabled',
    describe: 'disabled disables the control',
    props: { attrs: named, extra: { disabled: true } },
    expect: { queries: [{ role: 'spinbutton', props: { disabled: true } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-number-input', 'custom'] },
  },
];

export const numberInputContract = defineContract({
  name: 'NumberInput',
  names: { vue: 'TNumberInput', react: 'NumberInput' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/',
  anatomy: ['root', 'decrement', 'control', 'increment'],
  props: [
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'min', type: 'string' },
    { name: 'max', type: 'string' },
    { name: 'step', type: 'string', default: '1' },
    { name: 'size', type: 'enum', values: numberInputVariants.config.variants.size, default: 'md' },
    { name: 'invalid', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
    { name: 'readOnly', type: 'boolean', default: false },
    { name: 'decrementLabel', type: 'string', default: 'Decrease' },
    { name: 'incrementLabel', type: 'string', default: 'Increase' },
  ],
  cases,
});
