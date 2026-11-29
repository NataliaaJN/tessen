import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const knobVariants = defineVariants({
  base: 't-knob',
  variants: {},
  defaults: {},
});

export type KnobVariantProps = NonNullable<Parameters<typeof knobVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-knob'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'is a named slider that follows the arrow keys',
    props: {},
    steps: [{ do: 'key', key: 'ArrowUp', target: '.t-knob' }],
    expect: { queries: [{ role: 'slider', name: 'Volume', attrs: { 'aria-valuenow': '55' } }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-knob', 'custom'] },
  },
];

export const knobContract = defineContract({
  name: 'Knob',
  names: { vue: 'TKnob', react: 'Knob' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'label', type: 'string', required: true },
    { name: 'value', type: 'string' },
    { name: 'defaultValue', type: 'string' },
    { name: 'min', type: 'string' },
    { name: 'max', type: 'string' },
    { name: 'step', type: 'string' },
  ],
  cases,
});
