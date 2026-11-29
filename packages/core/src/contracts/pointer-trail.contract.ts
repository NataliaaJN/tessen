import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const pointerTrailVariants = defineVariants({
  base: 't-pointer-trail',
  variants: {},
  defaults: {},
});

export type PointerTrailVariantProps = NonNullable<Parameters<typeof pointerTrailVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-pointer-trail'], tag: 'div', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'hides the trail from assistive technology',
    props: {},
    expect: { within: { '.t-pointer-trail__layer': { attrs: { 'aria-hidden': 'true' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-pointer-trail', 'custom'] },
  },
];

export const pointerTrailContract = defineContract({
  name: 'PointerTrail',
  names: { vue: 'TPointerTrail', react: 'PointerTrail' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'spacing', type: 'string' },
  ],
  cases,
});
