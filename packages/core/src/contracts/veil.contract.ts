import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const veilVariants = defineVariants({
  base: 't-veil',
  variants: {},
  defaults: {},
});

export type VeilVariantProps = NonNullable<Parameters<typeof veilVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'A draft that is not ready yet.' },
    expect: { classes: ['t-veil'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the button reveals the content',
    props: {},
    steps: [{ do: 'click', target: '.t-veil button' }],
    expect: { attrs: { 'data-revealed': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'A draft that is not ready yet.', class: 'custom' },
    expect: { classes: ['t-veil', 'custom'] },
  },
];

export const veilContract = defineContract({
  name: 'Veil',
  names: { vue: 'TVeil', react: 'Veil' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'defaultRevealed', type: 'boolean', default: false },
    { name: 'revealLabel', type: 'string' },
    { name: 'hideLabel', type: 'string' },
  ],
  cases,
});
