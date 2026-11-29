import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const orbitMenuVariants = defineVariants({
  base: 't-orbit-menu',
  variants: {},
  defaults: {},
});

export type OrbitMenuVariantProps = NonNullable<Parameters<typeof orbitMenuVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-orbit-menu'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the central button opens the actions',
    props: {},
    steps: [{ do: 'click', target: '.t-orbit-menu__trigger' }],
    expect: { attrs: { 'data-open': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-orbit-menu', 'custom'] },
  },
];

export const orbitMenuContract = defineContract({
  name: 'OrbitMenu',
  names: { vue: 'TOrbitMenu', react: 'OrbitMenu' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'label', type: 'string' },
    { name: 'defaultOpen', type: 'boolean', default: false },
  ],
  cases,
});
