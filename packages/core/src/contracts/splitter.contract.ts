import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const splitterVariants = defineVariants({
  base: 't-splitter',
  variants: { orientation: ['horizontal', 'vertical'] },
  defaults: { orientation: 'horizontal' },
});

export type SplitterVariantProps = NonNullable<Parameters<typeof splitterVariants>[0]>;

export const clampSize = (size: number, min: number, max: number): number =>
  Math.round(Math.min(max, Math.max(min, size)));

/** New size of the first pane (percent) for a key on the handle; `undefined` for other keys. */
export function splitterKey(
  key: string,
  size: number,
  limits: { min: number; max: number; step: number },
  vertical: boolean,
): number | undefined {
  const { min, max, step } = limits;
  if (key === 'Home') return min;
  if (key === 'End') return max;
  if (key === (vertical ? 'ArrowDown' : 'ArrowRight')) return clampSize(size + step, min, max);
  if (key === (vertical ? 'ArrowUp' : 'ArrowLeft')) return clampSize(size - step, min, max);
  return undefined;
}

const handle = '[role="separator"]';
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'splits two panes in half with a focusable separator',
    props: {},
    expect: {
      classes: ['t-splitter'],
      attrs: { 'data-orientation': 'horizontal' },
      within: {
        [handle]: {
          attrs: {
            tabindex: '0',
            'aria-valuenow': '50',
            'aria-valuemin': '10',
            'aria-valuemax': '90',
            'aria-orientation': 'vertical',
            'aria-label': 'Resize panels',
          },
        },
      },
    },
  },
  {
    id: 'keyboard',
    describe: 'arrows resize in steps and report the size',
    props: { extra: { defaultSize: 40, step: 10 } },
    steps: [{ do: 'key', key: 'ArrowRight', target: handle }],
    expect: { emitted: ['50'], within: { [handle]: { attrs: { 'aria-valuenow': '50' } } } },
  },
  {
    id: 'limits',
    describe: 'End goes to the largest size allowed',
    props: { extra: { max: 70 } },
    steps: [{ do: 'key', key: 'End', target: handle }],
    expect: { emitted: ['70'] },
  },
  {
    id: 'vertical',
    describe: 'a vertical splitter has a horizontal separator moved with Up and Down',
    props: { extra: { orientation: 'vertical' } },
    steps: [{ do: 'key', key: 'ArrowUp', target: handle }],
    expect: {
      emitted: ['45'],
      within: { [handle]: { attrs: { 'aria-orientation': 'horizontal' } } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { class: 'custom' },
    expect: { classes: ['t-splitter', 'custom'] },
  },
];

export const splitterContract = defineContract({
  name: 'Splitter',
  names: { vue: 'TSplitter', react: 'Splitter' },
  category: 'layout',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/',
  anatomy: ['root', 'pane', 'handle'],
  props: [
    { name: 'size', type: 'string' },
    { name: 'defaultSize', type: 'string', default: '50' },
    { name: 'min', type: 'string', default: '10' },
    { name: 'max', type: 'string', default: '90' },
    { name: 'step', type: 'string', default: '5' },
    { name: 'handleLabel', type: 'string', default: 'Resize panels' },
    {
      name: 'orientation',
      type: 'enum',
      values: splitterVariants.config.variants.orientation,
      default: 'horizontal',
    },
  ],
  cases,
});
