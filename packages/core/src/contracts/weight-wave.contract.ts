import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const weightWaveVariants = defineVariants({
  base: 't-weight-wave',
  variants: {},
  defaults: {},
});

export type WeightWaveVariantProps = NonNullable<Parameters<typeof weightWaveVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-weight-wave'], tag: 'span', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'keeps the whole text readable',
    props: {},
    expect: { within: { '.t-weight-wave__text': { text: 'Feel the weight' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-weight-wave', 'custom'] },
  },
];

export const weightWaveContract = defineContract({
  name: 'WeightWave',
  names: { vue: 'TWeightWave', react: 'WeightWave' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [{ name: 'text', type: 'string', required: true }],
  cases,
});
