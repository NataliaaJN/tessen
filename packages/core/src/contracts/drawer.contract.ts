import { defineContract, type ContractCase } from './contract.ts';
import { dialogContract } from './dialog.contract.ts';
import { defineVariants } from '../variants.ts';

export const drawerVariants = defineVariants({
  base: 't-drawer',
  variants: { side: ['end', 'start', 'bottom'], size: ['md', 'sm', 'lg'] },
  defaults: { side: 'end', size: 'md' },
});

export type DrawerVariantProps = NonNullable<Parameters<typeof drawerVariants>[0]>;

/**
 * Same fixture as the dialog (`Drawer` > trigger "Open" + content with title, description, "Inside"
 * and close). It shares the dialog behaviour, so only the cases that matter to a side panel run.
 */
const shared = [
  'closed-by-default',
  'default-open',
  'escape-closes-and-restores-focus',
  'close-button-closes',
  'controlled-reports-the-request',
  'passthrough-class',
];
const cases: ContractCase[] = [
  ...dialogContract.cases.filter((c) => shared.includes(c.id)),
  {
    id: 'opens-labelled-described-modal',
    describe: 'a click opens a modal dialog named by its title and described by its description',
    props: {},
    steps: [{ do: 'click' }, { do: 'wait', selector: '[role=dialog]' }],
    expect: {
      attrs: { 'aria-expanded': 'true' },
      queries: [
        {
          role: 'dialog',
          name: 'Delete item',
          description: 'This cannot be undone.',
          attrs: { 'aria-modal': 'true' },
        },
      ],
      within: {
        '.t-drawer__backdrop': { present: true },
        '.t-drawer__content': { present: true },
      },
    },
  },
  {
    id: 'side-and-size',
    describe: 'the panel opens on the end side by default',
    props: { extra: { defaultOpen: true } },
    steps: [{ do: 'wait', selector: '[role="dialog"]' }],
    expect: {
      within: { '.t-drawer': { attrs: { 'data-side': 'end', 'data-size': 'md' } } },
    },
  },
];

export const drawerContract = defineContract({
  name: 'Drawer',
  names: { vue: 'TDrawer', react: 'Drawer' },
  category: 'overlays',
  tier: 'T2',
  engine: 'zag',
  apgPattern: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
  anatomy: ['trigger', 'backdrop', 'content', 'title', 'description', 'close'],
  props: [
    { name: 'open', type: 'boolean' },
    { name: 'defaultOpen', type: 'boolean', default: false },
    { name: 'modal', type: 'boolean', default: true },
    { name: 'closeOnEscape', type: 'boolean', default: true },
    { name: 'closeOnInteractOutside', type: 'boolean', default: true },
    { name: 'side', type: 'enum', values: drawerVariants.config.variants.side, default: 'end' },
    { name: 'size', type: 'enum', values: drawerVariants.config.variants.size, default: 'md' },
  ],
  cases,
});
