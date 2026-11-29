import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const inputGroupVariants = defineVariants({
  base: 't-input-group',
  variants: {},
  defaults: {},
});

export type InputGroupVariantProps = NonNullable<Parameters<typeof inputGroupVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a plain wrapper that joins its children',
    props: { label: 'x' },
    expect: { tag: 'div', text: 'x', classes: ['t-input-group'] },
  },
  {
    id: 'named',
    describe: 'it passes group semantics through when the consumer asks for them',
    props: { label: 'x', attrs: { role: 'group', 'aria-label': 'Price' } },
    expect: { role: 'group', name: 'Price' },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'x', class: 'custom' },
    expect: { classes: ['t-input-group', 'custom'] },
  },
];

export const inputGroupContract = defineContract({
  name: 'InputGroup',
  names: { vue: 'TInputGroup', react: 'InputGroup' },
  category: 'forms',
  tier: 'T1',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/',
  anatomy: ['root', 'addon'],
  props: [],
  cases,
});
