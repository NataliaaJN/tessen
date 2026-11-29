import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const toolbarVariants = defineVariants({
  base: 't-toolbar',
  variants: { orientation: ['horizontal', 'vertical'] },
  defaults: { orientation: 'horizontal' },
});

export type ToolbarVariantProps = NonNullable<Parameters<typeof toolbarVariants>[0]>;

/** The controls a toolbar moves between with the arrow keys. */
export const TOOLBAR_CONTROLS = 'button:not([disabled]), a[href], [data-toolbar-item]';

/** Index of the control to focus, wrapping at the ends; `undefined` for other keys. */
export function toolbarKey(
  key: string,
  index: number,
  count: number,
  vertical: boolean,
): number | undefined {
  if (count === 0) return undefined;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  if (key === (vertical ? 'ArrowDown' : 'ArrowRight')) return (index + 1) % count;
  if (key === (vertical ? 'ArrowUp' : 'ArrowLeft')) return (index - 1 + count) % count;
  return undefined;
}

/** Fixture: buttons "Bold" (data-id a), "Italic" (b) and "Underline" (c). */
const named = { 'aria-label': 'Format' };
const button = (id: string) => `[data-id="${id}"]`;
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a named toolbar with a single tab stop',
    props: { attrs: named },
    expect: {
      role: 'toolbar',
      name: 'Format',
      classes: ['t-toolbar'],
      attrs: { 'data-orientation': 'horizontal', 'aria-orientation': 'horizontal' },
      within: {
        [button('a')]: { attrs: { tabindex: '0' } },
        [button('b')]: { attrs: { tabindex: '-1' } },
      },
    },
  },
  {
    id: 'arrows',
    describe: 'arrows move focus and wrap around',
    props: { attrs: named },
    steps: [{ do: 'key', key: 'ArrowLeft', target: button('a') }],
    expect: {
      within: {
        [button('c')]: { focused: true, attrs: { tabindex: '0' } },
        [button('a')]: { attrs: { tabindex: '-1' } },
      },
    },
  },
  {
    id: 'vertical',
    describe: 'a vertical toolbar uses Up and Down',
    props: { attrs: named, extra: { orientation: 'vertical' } },
    steps: [{ do: 'key', key: 'ArrowDown', target: button('a') }],
    expect: {
      attrs: { 'aria-orientation': 'vertical' },
      within: { [button('b')]: { focused: true } },
    },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-toolbar', 'custom'] },
  },
];

export const toolbarContract = defineContract({
  name: 'Toolbar',
  names: { vue: 'TToolbar', react: 'Toolbar' },
  category: 'actions',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/',
  anatomy: ['root', 'separator'],
  props: [
    {
      name: 'orientation',
      type: 'enum',
      values: toolbarVariants.config.variants.orientation,
      default: 'horizontal',
    },
  ],
  cases,
});
