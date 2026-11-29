import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const tagVariants = defineVariants({
  base: 't-tag',
  variants: {
    tone: ['neutral', 'brand', 'success', 'warning', 'danger'],
    size: ['md', 'sm'],
  },
  defaults: { tone: 'neutral', size: 'md' },
});

export type TagVariantProps = NonNullable<Parameters<typeof tagVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a span with its content and no remove button',
    props: { label: 'Design' },
    expect: {
      tag: 'span',
      text: 'Design',
      classes: ['t-tag'],
      attrs: { 'data-tone': 'neutral', 'data-size': 'md' },
      parts: { '.t-tag__remove': false },
    },
  },
  {
    id: 'variants-reflect-attrs',
    describe: 'tone and size become data attributes',
    props: { label: 'x', extra: { tone: 'brand', size: 'sm' } },
    expect: { attrs: { 'data-tone': 'brand', 'data-size': 'sm' } },
  },
  {
    id: 'removable',
    describe: 'removable adds a named button',
    props: { label: 'Design', extra: { removable: true, removeLabel: 'Remove Design' } },
    expect: { queries: [{ role: 'button', name: 'Remove Design', attrs: { type: 'button' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'x', class: 'custom' },
    expect: { classes: ['t-tag', 'custom'] },
  },
];

export const tagContract = defineContract({
  name: 'Tag',
  names: { vue: 'TTag', react: 'Tag' },
  category: 'data-display',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
  anatomy: ['root', 'label', 'remove'],
  props: [
    { name: 'tone', type: 'enum', values: tagVariants.config.variants.tone, default: 'neutral' },
    { name: 'size', type: 'enum', values: tagVariants.config.variants.size, default: 'md' },
    { name: 'removable', type: 'boolean', default: false },
    { name: 'removeLabel', type: 'string', default: 'Remove' },
  ],
  cases,
});
