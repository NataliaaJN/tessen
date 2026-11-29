import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const pixelRevealVariants = defineVariants({
  base: 't-pixel-reveal',
  variants: {},
  defaults: {},
});

export type PixelRevealVariantProps = NonNullable<Parameters<typeof pixelRevealVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Pixel by pixel' },
    expect: { classes: ['t-pixel-reveal'], tag: 'div', attrs: {} },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Pixel by pixel', class: 'custom' },
    expect: { classes: ['t-pixel-reveal', 'custom'] },
  },
];

export const pixelRevealContract = defineContract({
  name: 'PixelReveal',
  names: { vue: 'TPixelReveal', react: 'PixelReveal' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [],
  cases,
});
