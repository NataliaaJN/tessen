import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const scrollTopVariants = defineVariants({
  base: 't-scroll-top',
  variants: { placement: ['fixed', 'sticky'] },
  defaults: { placement: 'fixed' },
});

export type ScrollTopVariantProps = NonNullable<Parameters<typeof scrollTopVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'hidden',
    describe: 'offers no button before the page has scrolled past the threshold',
    props: {},
    expect: {
      classes: ['t-scroll-top'],
      attrs: { 'data-placement': 'fixed', 'data-visible': null },
      parts: { button: false },
    },
  },
  {
    id: 'visible',
    describe: 'a threshold of zero shows the button',
    props: { extra: { threshold: 0 } },
    expect: {
      attrs: { 'data-visible': '' },
      queries: [{ role: 'button', name: 'Back to top' }],
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-scroll-top', 'custom'] },
  },
];

export const scrollTopContract = defineContract({
  name: 'ScrollTop',
  names: { vue: 'TScrollTop', react: 'ScrollTop' },
  category: 'navigation',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
  anatomy: ['root', 'button'],
  props: [
    { name: 'threshold', type: 'string', default: '300' },
    { name: 'target', type: 'string' },
    { name: 'label', type: 'string', default: 'Back to top' },
    {
      name: 'placement',
      type: 'enum',
      values: scrollTopVariants.config.variants.placement,
      default: 'fixed',
    },
  ],
  cases,
});
