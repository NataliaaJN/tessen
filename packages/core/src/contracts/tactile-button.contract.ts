import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const tactileButtonVariants = defineVariants({
  base: 't-tactile-button',
  variants: { tone: ['primary', 'neutral', 'danger'] },
  defaults: { tone: 'primary' },
});

export type TactileButtonVariantProps = NonNullable<Parameters<typeof tactileButtonVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Continue' },
    expect: { classes: ['t-tactile-button'], tag: 'button', attrs: { 'data-tone': 'primary' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Continue', class: 'custom' },
    expect: { classes: ['t-tactile-button', 'custom'] },
  },
];

export const tactileButtonContract = defineContract({
  name: 'TactileButton',
  names: { vue: 'TTactileButton', react: 'TactileButton' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    {
      name: 'tone',
      type: 'enum',
      values: tactileButtonVariants.config.variants.tone,
      default: 'primary',
    },
  ],
  cases,
});
