import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const meterGroupVariants = defineVariants({
  base: 't-meter-group',
  variants: { size: ['md', 'sm', 'lg'] },
  defaults: { size: 'md' },
});

export type MeterGroupVariantProps = NonNullable<Parameters<typeof meterGroupVariants>[0]>;

export type MeterTone = 'brand' | 'success' | 'warning' | 'danger' | 'neutral';

export interface MeterItem {
  label: string;
  value: number;
  tone?: MeterTone;
}

const TONES: readonly MeterTone[] = ['brand', 'success', 'warning', 'danger', 'neutral'];

export interface MeterSegment {
  label: string;
  tone: MeterTone;
  /** Share of `max`, 0-100, cut so the segments never add up to more than the bar. */
  percent: number;
}

export function meterSegments(items: readonly MeterItem[], max: number): MeterSegment[] {
  let used = 0;
  return items.map((item, index) => {
    const share = max > 0 ? (Math.max(0, item.value) / max) * 100 : 0;
    const percent = Math.max(0, Math.round(Math.min(share, 100 - used) * 100) / 100);
    used += percent;
    return {
      label: item.label,
      tone: item.tone ?? (TONES[index % TONES.length] as MeterTone),
      percent,
    };
  });
}

/** Fixture: "Photos" 30 and "Video" 20, out of 100. */
const named = { 'aria-label': 'Storage' };
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a named group with one segment and one legend entry per item',
    props: { attrs: named },
    expect: {
      role: 'group',
      name: 'Storage',
      classes: ['t-meter-group'],
      attrs: { 'data-size': 'md' },
      within: {
        '.t-meter-group__segment:nth-child(1)': { attrs: { 'data-tone': 'brand' } },
        '.t-meter-group__item:nth-child(2) .t-meter-group__label': { text: 'Video' },
        '.t-meter-group__item:nth-child(2) .t-meter-group__value': { text: '20%' },
      },
    },
  },
  {
    id: 'bar-is-decorative',
    describe: 'the bar is hidden from assistive technology: the legend carries the data',
    props: { attrs: named },
    expect: { within: { '.t-meter-group__bar': { attrs: { 'aria-hidden': 'true' } } } },
  },
  {
    id: 'max',
    describe: 'percentages are relative to max',
    props: { attrs: named, extra: { max: 200 } },
    expect: {
      within: { '.t-meter-group__item:nth-child(1) .t-meter-group__value': { text: '15%' } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-meter-group', 'custom'] },
  },
];

export const meterGroupContract = defineContract({
  name: 'MeterGroup',
  names: { vue: 'TMeterGroup', react: 'MeterGroup' },
  category: 'data-display',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/meter/',
  anatomy: ['root', 'bar', 'segment', 'legend', 'item', 'label', 'value'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'max', type: 'string', default: '100' },
    { name: 'size', type: 'enum', values: meterGroupVariants.config.variants.size, default: 'md' },
  ],
  cases,
});
