import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const dockVariants = defineVariants({
  base: 't-dock',
  variants: {},
  defaults: {},
});

export type DockVariantProps = NonNullable<Parameters<typeof dockVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { attrs: { 'aria-label': 'Tools' } },
    expect: { classes: ['t-dock'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'clicking a tool selects it',
    props: { attrs: { 'aria-label': 'Tools' } },
    steps: [{ do: 'click', target: '.t-dock button:nth-child(2)' }],
    expect: { queries: [{ role: 'button', name: 'Save', attrs: { 'aria-pressed': 'true' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: { 'aria-label': 'Tools' }, class: 'custom' },
    expect: { classes: ['t-dock', 'custom'] },
  },
];

export const dockContract = defineContract({
  name: 'Dock',
  names: { vue: 'TDock', react: 'Dock' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
  ],
  cases,
});
