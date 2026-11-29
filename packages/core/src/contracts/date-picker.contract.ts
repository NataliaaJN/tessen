import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const datePickerVariants = defineVariants({
  base: 't-date-picker',
  variants: { size: ['md', 'sm', 'lg'], invalid: 'boolean' },
  defaults: { size: 'md', invalid: false },
});

export type DatePickerVariantProps = NonNullable<Parameters<typeof datePickerVariants>[0]>;

/** Fixture: label "Due date", English. */
const base = { locale: 'en-US' };
const selected = { ...base, defaultValue: '2026-03-05' };
const trigger = '.t-date-picker__trigger';
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a labelled button that shows the placeholder and no calendar',
    props: { extra: base },
    expect: {
      classes: ['t-date-picker'],
      attrs: { 'data-size': 'md' },
      parts: { '[role="grid"]': false },
      within: {
        [trigger]: { attrs: { 'aria-expanded': 'false', 'aria-haspopup': 'dialog' } },
        '.t-date-picker__value': { text: 'Select a date' },
      },
    },
  },
  {
    id: 'open',
    describe: 'the button opens a dialog and focuses the selected day',
    props: { extra: selected },
    steps: [{ do: 'click', target: trigger }],
    expect: {
      within: {
        [trigger]: { attrs: { 'aria-expanded': 'true' } },
        '[data-date="2026-03-05"]': { focused: true },
      },
      queries: [{ role: 'dialog', name: 'Due date' }],
    },
  },
  {
    id: 'choose',
    describe: 'choosing a day closes the dialog, shows the date and returns focus',
    props: { extra: selected },
    steps: [
      { do: 'click', target: trigger },
      { do: 'click', target: '[data-date="2026-03-12"]' },
    ],
    expect: {
      emitted: ['2026-03-12'],
      parts: { '[role="grid"]': false },
      within: {
        [trigger]: { focused: true },
        '.t-date-picker__value': { text: 'Mar 12, 2026' },
      },
    },
  },
  {
    id: 'escape',
    describe: 'Escape closes the dialog and returns focus to the button',
    props: { extra: selected },
    steps: [
      { do: 'click', target: trigger },
      { do: 'key', key: 'Escape' },
    ],
    expect: {
      emitted: [],
      within: { [trigger]: { focused: true, attrs: { 'aria-expanded': 'false' } } },
    },
  },
  {
    id: 'disabled',
    describe: 'disabled disables the button',
    props: { extra: { ...base, disabled: true } },
    expect: { within: { [trigger]: { attrs: { disabled: '' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { extra: base, class: 'custom' },
    expect: { classes: ['t-date-picker', 'custom'] },
  },
];

export const datePickerContract = defineContract({
  name: 'DatePicker',
  names: { vue: 'TDatePicker', react: 'DatePicker' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/',
  anatomy: ['root', 'label', 'trigger', 'value', 'panel'],
  props: [
    { name: 'label', type: 'string', required: true },
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'min', type: 'string' },
    { name: 'max', type: 'string' },
    { name: 'locale', type: 'string', default: 'en-US' },
    { name: 'weekStartsOn', type: 'string', default: '1' },
    { name: 'placeholder', type: 'string', default: 'Select a date' },
    { name: 'name', type: 'string' },
    { name: 'size', type: 'enum', values: datePickerVariants.config.variants.size, default: 'md' },
    { name: 'invalid', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
    { name: 'previousLabel', type: 'string', default: 'Previous month' },
    { name: 'nextLabel', type: 'string', default: 'Next month' },
  ],
  cases,
});
