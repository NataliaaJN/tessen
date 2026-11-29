import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const marqueeVariants = defineVariants({
  base: 't-marquee',
  variants: { direction: ['start', 'end'] },
  defaults: { direction: 'start' },
});

export type MarqueeVariantProps = NonNullable<Parameters<typeof marqueeVariants>[0]>;

const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'renders its root with the documented defaults',
    props: { label: 'Vue · React · Tokens · Themes · Motion' },
    expect: { classes: ['t-marquee'], attrs: { 'data-direction': 'start' } },
  },
  {
    id: 'behaviour',
    describe: 'the button pauses the movement',
    props: {},
    steps: [{ do: 'click', target: '.t-marquee__toggle' }],
    expect: { attrs: { 'data-paused': '' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { label: 'Vue · React · Tokens · Themes · Motion', class: 'custom' },
    expect: { classes: ['t-marquee', 'custom'] },
  },
];

export const marqueeContract = defineContract({
  name: 'Marquee',
  names: { vue: 'TMarquee', react: 'Marquee' },
  category: 'motion',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
  anatomy: ['root'],
  props: [
    {
      name: 'direction',
      type: 'enum',
      values: marqueeVariants.config.variants.direction,
      default: 'start',
    },
    { name: 'duration', type: 'string' },
    { name: 'pauseLabel', type: 'string' },
    { name: 'playLabel', type: 'string' },
  ],
  cases,
});
