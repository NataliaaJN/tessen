import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const contextMenuVariants = defineVariants({
  base: 't-context-menu',
  variants: {},
  defaults: {},
});

export type ContextMenuVariantProps = NonNullable<Parameters<typeof contextMenuVariants>[0]>;

/**
 * Fixture: ContextMenu > Trigger "Right click here" + Content (Edit, Duplicate disabled,
 * separator, Delete). The content lives in a portal and looks like a DropdownMenu.
 */
const cases: ContractCase[] = [
  {
    id: 'closed',
    describe: 'is a focusable area that renders no menu until it is asked for',
    props: {},
    expect: {
      classes: ['t-context-menu__trigger'],
      attrs: { tabindex: '0' },
      within: { '[role="menu"]': { present: false } },
    },
  },
  {
    id: 'contextmenu-key',
    describe: 'defaultOpen shows the menu with its items',
    props: { extra: { defaultOpen: true } },
    steps: [{ do: 'wait', selector: '[role="menu"]' }],
    expect: { queries: [{ role: 'menuitem', name: 'Edit' }] },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the trigger',
    props: { class: 'custom' },
    expect: { classes: ['t-context-menu__trigger', 'custom'] },
  },
];

export const contextMenuContract = defineContract({
  name: 'ContextMenu',
  names: { vue: 'TContextMenu', react: 'ContextMenu' },
  category: 'overlays',
  tier: 'T2',
  engine: 'zag',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu/',
  anatomy: ['trigger', 'content', 'item', 'separator'],
  props: [
    { name: 'open', type: 'boolean' },
    { name: 'defaultOpen', type: 'boolean', default: false },
  ],
  cases,
});
