import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const splitRevealVariants = defineVariants({
  base: 't-split-reveal',
  variants: {},
  defaults: {},
});

export type SplitRevealVariantProps = NonNullable<Parameters<typeof splitRevealVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'The new collection' },
    expect: { classes: ['t-split-reveal'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the button parts the cover',
    props: {},
    steps: [{ do: 'click', target: '.t-split-reveal button' }],
    expect: { attrs: { 'data-open': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'The new collection', class: 'custom' },
    expect: { classes: ['t-split-reveal', 'custom'] },
  },
];

export const splitRevealContract = defineContract({
  name: 'SplitReveal',
  names: { vue: 'TSplitReveal', react: 'SplitReveal' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'defaultOpen', type: 'boolean', default: false },
    { name: 'openLabel', type: 'string' },
    { name: 'closeLabel', type: 'string' },
  ],
  cases,
});
