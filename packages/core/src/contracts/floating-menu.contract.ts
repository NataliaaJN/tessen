import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const floatingMenuVariants = defineVariants({
  base: 't-floating-menu',
  variants: {},
  defaults: {},
});

export type FloatingMenuVariantProps = NonNullable<Parameters<typeof floatingMenuVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-floating-menu'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the button unfolds the menu',
    props: {},
    steps: [{ do: 'click', target: '.t-floating-menu > button' }],
    expect: { attrs: { 'data-open': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-floating-menu', 'custom'] },
  },
];

export const floatingMenuContract = defineContract({
  name: 'FloatingMenu',
  names: { vue: 'TFloatingMenu', react: 'FloatingMenu' },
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
