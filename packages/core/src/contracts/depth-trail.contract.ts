import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const depthTrailVariants = defineVariants({
  base: 't-depth-trail',
  variants: {},
  defaults: {},
});

export type DepthTrailVariantProps = NonNullable<Parameters<typeof depthTrailVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-depth-trail'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'exploring goes one level down',
    props: {},
    steps: [{ do: 'click', target: '.t-depth-trail__next' }],
    expect: {
      within: { '.t-depth-trail__level:nth-child(2)': { attrs: { 'data-state': 'current' } } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-depth-trail', 'custom'] },
  },
];

export const depthTrailContract = defineContract({
  name: 'DepthTrail',
  names: { vue: 'TDepthTrail', react: 'DepthTrail' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'backLabel', type: 'string' },
    { name: 'nextLabel', type: 'string' },
  ],
  cases,
});
