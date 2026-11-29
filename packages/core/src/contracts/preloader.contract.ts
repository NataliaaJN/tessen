import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const preloaderVariants = defineVariants({
  base: 't-preloader',
  variants: {},
  defaults: {},
});

export type PreloaderVariantProps = NonNullable<Parameters<typeof preloaderVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-preloader'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'is a progressbar with its value',
    props: {},
    expect: {
      queries: [{ role: 'progressbar', name: 'Loading', attrs: { 'aria-valuenow': '40' } }],
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-preloader', 'custom'] },
  },
];

export const preloaderContract = defineContract({
  name: 'Preloader',
  names: { vue: 'TPreloader', react: 'Preloader' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'progress', type: 'string', required: true },
    { name: 'label', type: 'string' },
  ],
  cases,
});
