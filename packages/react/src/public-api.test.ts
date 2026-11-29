import { describe, expect, it } from 'vitest';
import * as publicApi from './index.ts';

// Condition C1 of ADR 0004: the engine stays behind TESSEN. No Zag function, machine or context
// is part of the public surface; only components are.
describe('public API (@tessen-ui/react)', () => {
  const names = Object.keys(publicApi);

  it('exports only components (PascalCase, no prefix: ADR 0011) and createToaster', () => {
    expect(names.filter((name) => !/^[A-Z]/.test(name))).toEqual(['createToaster']);
  });

  it('has no duplicate or engine-shaped exports', () => {
    expect(new Set(names).size).toBe(names.length);
    // `ContextMenu` is a component (a right click menu), not an engine context.
    const engine = /zag|machine|connect|presence|context/i;
    expect(names.filter((name) => engine.test(name.replace('ContextMenu', '')))).toEqual([]);
  });

  it('exports every T1 component of the catalog', () => {
    for (const name of [
      'Button',
      'IconButton',
      'Link',
      'Field',
      'Input',
      'Textarea',
      'Checkbox',
      'RadioGroup',
      'Switch',
      'NativeSelect',
      'Tabs',
      'Tooltip',
      'Dialog',
      'Alert',
      'Badge',
      'Spinner',
      'Skeleton',
      'Card',
      'Stack',
      'Container',
      'Grid',
      'Divider',
      'AspectRatio',
      'VisuallyHidden',
    ]) {
      expect(names, name).toContain(name);
    }
  });

  it('exports the native T2 components', () => {
    for (const name of [
      'Progress',
      'Drawer',
      'DrawerClose',
      'DrawerContent',
      'DrawerDescription',
      'DrawerTitle',
      'DrawerTrigger',
      'Rating',
      'SegmentedControl',
      'SegmentedControlItem',
      'Stepper',
      'Tag',
      'Timeline',
      'TimelineItem',
      'Avatar',
      'Breadcrumbs',
      'BreadcrumbItem',
      'EmptyState',
      'List',
      'ListItem',
      'ToggleButton',
      'ButtonGroup',
      'Table',
      'TableRow',
      'TableCell',
      'TableHeaderCell',
      'Pagination',
    ]) {
      expect(names, name).toContain(name);
    }
  });

  it('exports the Zag-based T2 components', () => {
    for (const name of [
      'Select',
      'Combobox',
      'Slider',
      'Toaster',
      'Popover',
      'PopoverTrigger',
      'PopoverContent',
      'DropdownMenu',
      'DropdownMenuTrigger',
      'DropdownMenuContent',
      'DropdownMenuItem',
      'DropdownMenuSeparator',
      'AlertDialog',
      'AlertDialogTrigger',
      'AlertDialogContent',
      'AlertDialogCancel',
      'AlertDialogAction',
      'Accordion',
      'AccordionItem',
      'AccordionTrigger',
      'AccordionContent',
    ]) {
      expect(names, name).toContain(name);
    }
  });

  it('exports the form, data and layout components', () => {
    for (const name of [
      'NumberInput',
      'PasswordInput',
      'OtpInput',
      'InputGroup',
      'InputGroupAddon',
      'Fieldset',
      'Listbox',
      'MultiSelect',
      'Calendar',
      'DatePicker',
      'FileUpload',
      'Tree',
      'MeterGroup',
      'AvatarGroup',
      'Toolbar',
      'ToolbarSeparator',
      'Splitter',
      'ScrollTop',
      'ContextMenu',
      'ContextMenuTrigger',
      'ContextMenuContent',
      'ContextMenuItem',
      'ContextMenuSeparator',
    ]) {
      expect(names, name).toContain(name);
    }
  });
});
