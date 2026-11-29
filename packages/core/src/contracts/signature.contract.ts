import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const signatureVariants = defineVariants({
  base: 't-signature',
  variants: { loop: 'boolean' },
  defaults: { loop: false },
});

export type SignatureVariantProps = NonNullable<Parameters<typeof signatureVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-signature'], tag: 'svg', attrs: { 'data-loop': null } },
  },
  {
    id: 'behaviour',
    describe: 'is a named image',
    props: {},
    expect: { attrs: { role: 'img', 'aria-label': 'Signature' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-signature', 'custom'] },
  },
];

export const signatureContract = defineContract({
  name: 'Signature',
  names: { vue: 'TSignature', react: 'Signature' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'loop', type: 'boolean', default: false },
    { name: 'path', type: 'string', required: true },
    { name: 'label', type: 'string', required: true },
    { name: 'viewBox', type: 'string' },
  ],
  cases,
});
