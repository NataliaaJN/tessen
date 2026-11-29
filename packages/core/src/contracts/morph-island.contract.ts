import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const morphIslandVariants = defineVariants({
  base: 't-morph-island',
  variants: {},
  defaults: {},
});

export type MorphIslandVariantProps = NonNullable<Parameters<typeof morphIslandVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-morph-island'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the pill opens the panel',
    props: {},
    steps: [{ do: 'click', target: '.t-morph-island__trigger' }],
    expect: { attrs: { 'data-open': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-morph-island', 'custom'] },
  },
];

export const morphIslandContract = defineContract({
  name: 'MorphIsland',
  names: { vue: 'TMorphIsland', react: 'MorphIsland' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'label', type: 'string', required: true },
    { name: 'defaultOpen', type: 'boolean', default: false },
  ],
  cases,
});
