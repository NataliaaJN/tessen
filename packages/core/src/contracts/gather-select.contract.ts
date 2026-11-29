import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const gatherSelectVariants = defineVariants({
  base: 't-gather-select',
  variants: {},
  defaults: {},
});

export type GatherSelectVariantProps = NonNullable<Parameters<typeof gatherSelectVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-gather-select'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'choosing pieces raises the tray',
    props: {},
    steps: [{ do: 'click', target: '.t-gather-select__grid li:nth-child(1) button' }],
    expect: { within: { '.t-gather-select__tray': { attrs: { 'data-open': '' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-gather-select', 'custom'] },
  },
];

export const gatherSelectContract = defineContract({
  name: 'GatherSelect',
  names: { vue: 'TGatherSelect', react: 'GatherSelect' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'actionLabel', type: 'string' },
    { name: 'clearLabel', type: 'string' },
    { name: 'countLabel', type: 'string' },
  ],
  cases,
});
