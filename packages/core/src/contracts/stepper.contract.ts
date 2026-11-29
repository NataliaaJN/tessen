import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const stepperVariants = defineVariants({
  base: 't-stepper',
  variants: { orientation: ['horizontal', 'vertical'] },
  defaults: { orientation: 'horizontal' },
});

export type StepperVariantProps = NonNullable<Parameters<typeof stepperVariants>[0]>;

export interface StepperStep {
  title: string;
  description?: string;
}

export type StepState = 'complete' | 'current' | 'upcoming';

/** State of the step at `index` when `current` (0-based) is the active one. */
export const stepState = (index: number, current: number): StepState =>
  index < current ? 'complete' : index === current ? 'current' : 'upcoming';

/** Fixture: three steps "Account", "Profile" and "Review". */
const named = { 'aria-label': 'Sign up' };
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is an ordered list whose first step is current',
    props: { attrs: named },
    expect: {
      tag: 'ol',
      name: 'Sign up',
      classes: ['t-stepper'],
      attrs: { 'data-orientation': 'horizontal' },
      within: {
        '.t-stepper__step:nth-child(1)': {
          attrs: { 'aria-current': 'step', 'data-state': 'current' },
        },
        '.t-stepper__step:nth-child(2)': {
          attrs: { 'aria-current': null, 'data-state': 'upcoming' },
        },
      },
    },
  },
  {
    id: 'current',
    describe: 'earlier steps are complete and say so',
    props: { attrs: named, extra: { current: 1 } },
    expect: {
      within: {
        '.t-stepper__step:nth-child(1)': { attrs: { 'data-state': 'complete' } },
        '.t-stepper__step:nth-child(2)': { attrs: { 'aria-current': 'step' } },
        '.t-stepper__status': { text: 'Completed' },
      },
    },
  },
  {
    id: 'vertical',
    describe: 'orientation becomes a data attribute',
    props: { attrs: named, extra: { orientation: 'vertical' } },
    expect: { attrs: { 'data-orientation': 'vertical' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-stepper', 'custom'] },
  },
];

export const stepperContract = defineContract({
  name: 'Stepper',
  names: { vue: 'TStepper', react: 'Stepper' },
  category: 'navigation',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/TR/wai-aria-1.2/#aria-current',
  anatomy: ['root', 'step', 'marker', 'title', 'description', 'status'],
  props: [
    { name: 'steps', type: 'string', required: true },
    { name: 'current', type: 'string', default: '0' },
    {
      name: 'orientation',
      type: 'enum',
      values: stepperVariants.config.variants.orientation,
      default: 'horizontal',
    },
    { name: 'completedLabel', type: 'string', default: 'Completed' },
  ],
  cases,
});
