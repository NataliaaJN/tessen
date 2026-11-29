import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const layerRevealVariants = defineVariants({
  base: 't-layer-reveal',
  variants: {},
  defaults: {},
});

export type LayerRevealVariantProps = NonNullable<Parameters<typeof layerRevealVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-layer-reveal'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the stack separates its layers',
    props: {},
    steps: [{ do: 'click', target: '.t-layer-reveal__stack' }],
    expect: { within: { '.t-layer-reveal__stack': { attrs: { 'aria-expanded': 'true' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-layer-reveal', 'custom'] },
  },
];

export const layerRevealContract = defineContract({
  name: 'LayerReveal',
  names: { vue: 'TLayerReveal', react: 'LayerReveal' },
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
