import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const stageDetailVariants = defineVariants({
  base: 't-stage-detail',
  variants: {},
  defaults: {},
});

export type StageDetailVariantProps = NonNullable<Parameters<typeof stageDetailVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-stage-detail'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'a card takes the stage',
    props: {},
    steps: [{ do: 'click', target: '.t-stage-detail__card' }],
    expect: { within: { '.t-stage-detail__detail': { present: true } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-stage-detail', 'custom'] },
  },
];

export const stageDetailContract = defineContract({
  name: 'StageDetail',
  names: { vue: 'TStageDetail', react: 'StageDetail' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'closeLabel', type: 'string' },
  ],
  cases,
});
