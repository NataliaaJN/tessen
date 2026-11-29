import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const underlayNavVariants = defineVariants({
  base: 't-underlay-nav',
  variants: {},
  defaults: {},
});

export type UnderlayNavVariantProps = NonNullable<Parameters<typeof underlayNavVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-underlay-nav'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the button moves the page aside',
    props: {},
    steps: [{ do: 'click', target: '.t-underlay-nav__page button' }],
    expect: { attrs: { 'data-open': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-underlay-nav', 'custom'] },
  },
];

export const underlayNavContract = defineContract({
  name: 'UnderlayNav',
  names: { vue: 'TUnderlayNav', react: 'UnderlayNav' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'label', type: 'string', required: true },
    { name: 'items', type: 'string', required: true },
    { name: 'defaultOpen', type: 'boolean', default: false },
  ],
  cases,
});
