import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const highlightVariants = defineVariants({
  base: 't-highlight',
  variants: { effect: ['marker', 'underline', 'strike', 'circle'] },
  defaults: { effect: 'marker' },
});

export type HighlightVariantProps = NonNullable<Parameters<typeof highlightVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'less but better' },
    expect: { classes: ['t-highlight'], tag: 'span', attrs: { 'data-effect': 'marker' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'less but better', class: 'custom' },
    expect: { classes: ['t-highlight', 'custom'] },
  },
];

export const highlightContract = defineContract({
  name: 'Highlight',
  names: { vue: 'THighlight', react: 'Highlight' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    {
      name: 'effect',
      type: 'enum',
      values: highlightVariants.config.variants.effect,
      default: 'marker',
    },
  ],
  cases,
});
