import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const timelineVariants = defineVariants({
  base: 't-timeline',
  variants: { size: ['md', 'sm'] },
  defaults: { size: 'md' },
});

export const timelineItemVariants = defineVariants({
  base: 't-timeline__item',
  variants: { tone: ['neutral', 'brand', 'success', 'warning', 'danger'] },
  defaults: { tone: 'neutral' },
});

export type TimelineVariantProps = NonNullable<Parameters<typeof timelineVariants>[0]>;
export type TimelineItemVariantProps = NonNullable<Parameters<typeof timelineItemVariants>[0]>;

/** Fixture: `Timeline` with one `TimelineItem` (title "Released", time "Today"). */
const named = { 'aria-label': 'History' };
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is an ordered list of events with title and time',
    props: { attrs: named },
    expect: {
      tag: 'ol',
      name: 'History',
      classes: ['t-timeline'],
      attrs: { 'data-size': 'md' },
      within: {
        '.t-timeline__item': { attrs: { 'data-tone': 'neutral' } },
        '.t-timeline__title': { text: 'Released' },
        '.t-timeline__time': { text: 'Today' },
      },
    },
  },
  {
    id: 'size',
    describe: 'size becomes a data attribute',
    props: { attrs: named, extra: { size: 'sm' } },
    expect: { attrs: { 'data-size': 'sm' } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-timeline', 'custom'] },
  },
];

export const timelineContract = defineContract({
  name: 'Timeline',
  names: { vue: 'TTimeline', react: 'Timeline' },
  category: 'data-display',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/TR/wai-aria-1.2/#list',
  anatomy: ['root', 'item', 'marker', 'title', 'time', 'body'],
  props: [
    { name: 'size', type: 'enum', values: timelineVariants.config.variants.size, default: 'md' },
  ],
  cases,
});
