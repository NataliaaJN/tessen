import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const dropZoneVariants = defineVariants({
  base: 't-drop-zone',
  variants: {},
  defaults: {},
});

export type DropZoneVariantProps = NonNullable<Parameters<typeof dropZoneVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Drop a file or choose one' },
    expect: { classes: ['t-drop-zone'], tag: 'label', attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'offers a real file input',
    props: {},
    expect: { within: { '.t-drop-zone__input': { attrs: { type: 'file' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Drop a file or choose one', class: 'custom' },
    expect: { classes: ['t-drop-zone', 'custom'] },
  },
];

export const dropZoneContract = defineContract({
  name: 'DropZone',
  names: { vue: 'TDropZone', react: 'DropZone' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'accept', type: 'string' },
    { name: 'multiple', type: 'boolean', default: false },
  ],
  cases,
});
