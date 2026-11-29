import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const bookingFlowVariants = defineVariants({
  base: 't-booking-flow',
  variants: {},
  defaults: {},
});

export type BookingFlowVariantProps = NonNullable<Parameters<typeof bookingFlowVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: {},
    expect: { classes: ['t-booking-flow'], attrs: {} },
  },
  {
    id: 'behaviour',
    describe: 'an hour can be confirmed',
    props: {},
    steps: [
      { do: 'click', target: '.t-booking-flow__time' },
      { do: 'click', target: '.t-booking-flow__confirm' },
    ],
    expect: { attrs: { 'data-booked': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-booking-flow', 'custom'] },
  },
];

export const bookingFlowContract = defineContract({
  name: 'BookingFlow',
  names: { vue: 'TBookingFlow', react: 'BookingFlow' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    { name: 'days', type: 'string', required: true },
    { name: 'confirmLabel', type: 'string' },
    { name: 'confirmedLabel', type: 'string' },
    { name: 'changeLabel', type: 'string' },
  ],
  cases,
});
