import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const transferBridgeVariants = defineVariants({
  base: 't-transfer-bridge',
  variants: {},
  defaults: {},
});

export type TransferBridgeVariantProps = NonNullable<Parameters<typeof transferBridgeVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-transfer-bridge'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'the selection moves to the destination',
    props: {},
    steps: [
      { do: 'click', target: '.t-transfer-bridge__piece' },
      { do: 'click', target: '.t-transfer-bridge__action' },
    ],
    expect: { within: { '.t-transfer-bridge__count': { text: '1' } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-transfer-bridge', 'custom'] },
  },
];

export const transferBridgeContract = defineContract({
  name: 'TransferBridge',
  names: { vue: 'TTransferBridge', react: 'TransferBridge' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'targetLabel', type: 'string' },
    { name: 'actionLabel', type: 'string' },
    { name: 'resetLabel', type: 'string' },
  ],
  cases,
});
