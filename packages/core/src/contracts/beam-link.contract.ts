import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const beamLinkVariants = defineVariants({
  base: 't-beam-link',
  variants: {},
  defaults: {},
});

export type BeamLinkVariantProps = NonNullable<Parameters<typeof beamLinkVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-beam-link'], attrs: {} },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-beam-link', 'custom'] },
  },
];

export const beamLinkContract = defineContract({
  name: 'BeamLink',
  names: { vue: 'TBeamLink', react: 'BeamLink' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'hub', type: 'string', required: true },
  ],
  cases,
});
