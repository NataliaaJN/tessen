import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const ratingVariants = defineVariants({
  base: 't-rating',
  variants: { size: ['md', 'sm', 'lg'] },
  defaults: { size: 'md' },
});

export type RatingVariantProps = NonNullable<Parameters<typeof ratingVariants>[0]>;

/** Accessible name of one star, and of a read-only rating. Shared by Vue and React. */
export const ratingText = (value: number, max: number): string => `${value} of ${max}`;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a radiogroup of five stars with nothing selected',
    props: { attrs: { 'aria-label': 'Quality' } },
    expect: {
      role: 'radiogroup',
      name: 'Quality',
      classes: ['t-rating'],
      attrs: { 'data-size': 'md' },
      queries: [
        { role: 'radio', name: '1 of 5', props: { checked: false } },
        { role: 'radio', name: '5 of 5', props: { checked: false } },
      ],
    },
  },
  {
    id: 'default-value',
    describe: 'defaultValue checks that star',
    props: { attrs: { 'aria-label': 'Quality' }, extra: { defaultValue: 3 } },
    expect: { queries: [{ role: 'radio', name: '3 of 5', props: { checked: true } }] },
  },
  {
    id: 'select',
    describe: 'clicking a star selects and reports it',
    props: { attrs: { 'aria-label': 'Quality' } },
    steps: [{ do: 'click', target: 'input[value="4"]' }],
    expect: {
      emitted: ['4'],
      queries: [{ role: 'radio', name: '4 of 5', props: { checked: true } }],
    },
  },
  {
    id: 'read-only',
    describe: 'readOnly is a static image that states the value',
    props: {
      attrs: { 'aria-label': 'Quality' },
      extra: { readOnly: true, defaultValue: 2, max: 3 },
    },
    expect: {
      role: 'img',
      name: 'Quality: 2 of 3',
      parts: { input: false },
    },
  },
  {
    id: 'disabled',
    describe: 'disabled disables every star',
    props: { attrs: { 'aria-label': 'Quality' }, extra: { disabled: true } },
    expect: { queries: [{ role: 'radio', name: '1 of 5', props: { disabled: true } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: { 'aria-label': 'x' }, class: 'custom' },
    expect: { classes: ['t-rating', 'custom'] },
  },
];

export const ratingContract = defineContract({
  name: 'Rating',
  names: { vue: 'TRating', react: 'Rating' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/radio/',
  anatomy: ['root', 'item', 'input', 'star'],
  props: [
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'max', type: 'string', default: '5' },
    { name: 'name', type: 'string' },
    { name: 'size', type: 'enum', values: ratingVariants.config.variants.size, default: 'md' },
    { name: 'readOnly', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
  ],
  cases,
});
