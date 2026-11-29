import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const scrollFadeVariants = defineVariants({
  base: 't-scroll-fade',
  variants: {},
  defaults: {},
});

export type ScrollFadeVariantProps = NonNullable<Parameters<typeof scrollFadeVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'A list long enough to scroll.' },
    expect: { classes: ['t-scroll-fade'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'is a region reachable by keyboard',
    props: {},
    expect: { attrs: { role: 'region', tabindex: '0' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'A list long enough to scroll.', class: 'custom' },
    expect: { classes: ['t-scroll-fade', 'custom'] },
  },
];

export const scrollFadeContract = defineContract({
  name: 'ScrollFade',
  names: { vue: 'TScrollFade', react: 'ScrollFade' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [{ name: 'label', type: 'string' }],
  cases,
});
