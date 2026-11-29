import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const cardStackVariants = defineVariants({
  base: 't-card-stack',
  variants: {},
  defaults: {},
});

export type CardStackVariantProps = NonNullable<Parameters<typeof cardStackVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-card-stack'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the button spreads the pile',
    props: {},
    steps: [{ do: 'click', target: '.t-card-stack button' }],
    expect: { attrs: { 'data-expanded': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-card-stack', 'custom'] },
  },
];

export const cardStackContract = defineContract({
  name: 'CardStack',
  names: { vue: 'TCardStack', react: 'CardStack' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'defaultExpanded', type: 'boolean', default: false },
    { name: 'expandLabel', type: 'string' },
    { name: 'collapseLabel', type: 'string' },
  ],
  cases,
});
