import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const approvalStampVariants = defineVariants({
  base: 't-approval-stamp',
  variants: {},
  defaults: {},
});

export type ApprovalStampVariantProps = NonNullable<Parameters<typeof approvalStampVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-approval-stamp'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'approving stamps the document',
    props: {},
    steps: [{ do: 'click', target: '.t-approval-stamp button' }],
    expect: { attrs: { 'data-approved': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-approval-stamp', 'custom'] },
  },
];

export const approvalStampContract = defineContract({
  name: 'ApprovalStamp',
  names: { vue: 'TApprovalStamp', react: 'ApprovalStamp' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'title', type: 'string', required: true },
    { name: 'description', type: 'string' },
    { name: 'stampLabel', type: 'string' },
    { name: 'actionLabel', type: 'string' },
    { name: 'resetLabel', type: 'string' },
  ],
  cases,
});
