import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const glideNavVariants = defineVariants({
  base: 't-glide-nav',
  variants: {},
  defaults: {},
});

export type GlideNavVariantProps = NonNullable<Parameters<typeof glideNavVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { attrs: { 'aria-label': 'Board' } },
    expect: { classes: ['t-glide-nav'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'clicking an item selects it',
    props: { attrs: { 'aria-label': 'Board' } },
    steps: [{ do: 'click', target: '.t-glide-nav__list button:nth-child(2)' }],
    expect: {
      queries: [{ role: 'button', name: 'In progress', attrs: { 'aria-pressed': 'true' } }],
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: { 'aria-label': 'Board' }, class: 'custom' },
    expect: { classes: ['t-glide-nav', 'custom'] },
  },
];

export const glideNavContract = defineContract({
  name: 'GlideNav',
  names: { vue: 'TGlideNav', react: 'GlideNav' },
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
