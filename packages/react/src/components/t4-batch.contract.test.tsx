import { expectNoA11yViolations, runContract, type Adapter } from '@tessen-ui/contract-runner';
import {
  avatarGroupContract,
  calendarContract,
  contextMenuContract,
  datePickerContract,
  fieldsetContract,
  fileUploadContract,
  inputGroupContract,
  listboxContract,
  meterGroupContract,
  multiSelectContract,
  numberInputContract,
  otpInputContract,
  passwordInputContract,
  scrollTopContract,
  splitterContract,
  toolbarContract,
  treeContract,
} from '@tessen-ui/core';
import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import type { ComponentType } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { reactAdapter } from '../../test/adapter.tsx';
import { AvatarGroup } from './avatar-group/index.ts';
import { Calendar } from './calendar/index.ts';
import { DatePicker } from './date-picker/index.ts';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  type ContextMenuProps,
} from './dropdown-menu/index.ts';
import { Fieldset } from './fieldset/index.ts';
import { FileUpload } from './file-upload/index.ts';
import { InputGroup, InputGroupAddon } from './input-group/index.ts';
import { Listbox } from './listbox/index.ts';
import { MeterGroup } from './meter-group/index.ts';
import { MultiSelect } from './multi-select/index.ts';
import { NumberInput } from './number-input/index.ts';
import { OtpInput } from './otp-input/index.ts';
import { PasswordInput } from './password-input/index.ts';
import { ScrollTop } from './scroll-top/index.ts';
import { Splitter } from './splitter/index.ts';
import { Toolbar, ToolbarSeparator } from './toolbar/index.ts';
import { Tree, type TreeProps } from './tree/index.ts';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
];
const files = [
  {
    value: 'src',
    label: 'src',
    children: [
      { value: 'app', label: 'App' },
      { value: 'main', label: 'Main' },
    ],
  },
  { value: 'readme', label: 'README' },
];
const usage = [
  { label: 'Photos', value: 30 },
  { label: 'Video', value: 20 },
];
const team = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Katherine Johnson'].map((name) => ({
  name,
}));

const format = [
  <button key="a" type="button" data-id="a">
    Bold
  </button>,
  <button key="b" type="button" data-id="b">
    Italic
  </button>,
  <ToolbarSeparator key="s" />,
  <button key="c" type="button" data-id="c">
    Underline
  </button>,
];

const adapter = (
  component: ComponentType<never>,
  options: Parameters<typeof reactAdapter>[2] = {},
) => reactAdapter('React (RTL)', component, { labelAs: 'none', ...options });
/** Components whose root is not the first rendered element's own box (wrapper around an input). */
const valueEvent = 'onValueChange';

// These wrappers put the consumer's `aria-label` on the input and `className` on the wrapper.
const wrapperRoot = (selector: string) => (element: HTMLElement) =>
  element.closest<HTMLElement>(selector) ?? element;

runContract(
  numberInputContract,
  adapter(NumberInput, { valueEvent, root: wrapperRoot('.t-number-input') }),
);
runContract(passwordInputContract, adapter(PasswordInput, { valueEvent }));
runContract(otpInputContract, adapter(OtpInput, { valueEvent }));
runContract(inputGroupContract, reactAdapter('React (RTL)', InputGroup));
runContract(fieldsetContract, reactAdapter('React (RTL)', Fieldset));
runContract(listboxContract, adapter(Listbox, { props: { items: fruits } }));
runContract(
  multiSelectContract,
  adapter(MultiSelect, { props: { items: fruits, label: 'Fruit' } }),
);
runContract(calendarContract, adapter(Calendar, { valueEvent }));
runContract(datePickerContract, adapter(DatePicker, { valueEvent, props: { label: 'Due date' } }));
runContract(fileUploadContract, adapter(FileUpload));
runContract(treeContract, adapter(Tree, { valueEvent, props: { items: files } }));
runContract(meterGroupContract, adapter(MeterGroup, { props: { items: usage } }));
runContract(avatarGroupContract, adapter(AvatarGroup, { props: { items: team } }));
runContract(toolbarContract, adapter(Toolbar, { props: { children: format } }));
runContract(splitterContract, adapter(Splitter, { valueEvent: 'onSizeChange' }));
runContract(scrollTopContract, adapter(ScrollTop));

function renderMenu(props: ContextMenuProps, className?: string) {
  return render(
    <ContextMenu {...props}>
      <ContextMenuTrigger className={className}>Right click here</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem value="edit">Edit</ContextMenuItem>
        <ContextMenuItem value="duplicate" disabled>
          Duplicate
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem value="delete">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>,
  );
}

const menuAdapter: Adapter = {
  name: 'React (RTL)',
  mount(neutral) {
    const result = renderMenu({ ...(neutral.extra as ContextMenuProps) }, neutral.class);
    return {
      root: result.container.firstElementChild as HTMLElement,
      clicks: () => 0,
      unmount: () => result.unmount(),
    };
  },
};
runContract(contextMenuContract, menuAdapter);

describe('form batch · behaviour', () => {
  it('ContextMenu opens on right click', async () => {
    const { unmount } = renderMenu({});
    fireEvent.contextMenu(screen.getByText('Right click here'));
    await expect.poll(() => document.body.querySelector('[role="menu"]')).not.toBeNull();
    unmount();
  });

  it('NumberInput accepts typed numbers and clamps them on blur', async () => {
    const onValueChange = vi.fn();
    const { unmount } = render(
      <NumberInput aria-label="Quantity" max={10} onValueChange={onValueChange} />,
    );
    const input = screen.getByRole<HTMLInputElement>('spinbutton');
    const user = userEvent.setup();
    await user.type(input, '25');
    expect(onValueChange).toHaveBeenLastCalledWith(25);
    await user.tab();
    expect(input.value).toBe('10');
    await user.clear(input);
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    unmount();
  });

  it('OtpInput fills every box from a paste and reports completion', async () => {
    const onComplete = vi.fn();
    const { unmount } = render(<OtpInput aria-label="Code" length={4} onComplete={onComplete} />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('textbox', { name: 'Character 1 of 4' }));
    await user.paste('12-34');
    expect(onComplete).toHaveBeenCalledWith('1234');
    unmount();
  });

  it('OtpInput replaces the character of a filled box', async () => {
    const onValueChange = vi.fn();
    const { unmount } = render(
      <OtpInput aria-label="Code" length={3} defaultValue="123" onValueChange={onValueChange} />,
    );
    const user = userEvent.setup();
    await user.click(screen.getByRole('textbox', { name: 'Character 2 of 3' }));
    await user.keyboard('9');
    expect(onValueChange).toHaveBeenLastCalledWith('193');
    unmount();
  });

  it('FileUpload lists accepted files, refuses the rest and removes', async () => {
    const onValueChange = vi.fn();
    const onReject = vi.fn();
    const { container, unmount } = render(
      <FileUpload
        label="Attachments"
        multiple
        accept=".txt"
        onValueChange={onValueChange}
        onReject={onReject}
      />,
    );
    const user = userEvent.setup({ applyAccept: false });
    await user.upload(container.querySelector<HTMLInputElement>('input[type="file"]')!, [
      new File(['a'], 'notes.txt', { type: 'text/plain' }),
      new File(['b'], 'photo.png', { type: 'image/png' }),
    ]);
    expect(screen.getByText('notes.txt')).toBeTruthy();
    expect(screen.getByText('photo.png: this file type is not accepted')).toBeTruthy();
    expect(onReject).toHaveBeenCalledOnce();
    await expectNoA11yViolations(container);
    await user.click(screen.getByRole('button', { name: 'Remove notes.txt' }));
    expect(onValueChange).toHaveBeenLastCalledWith([]);
    unmount();
  });

  it('DatePicker and MultiSelect close when the pointer goes elsewhere', async () => {
    const { unmount } = render(
      <>
        <DatePicker label="Due date" />
        <MultiSelect label="Fruit" items={fruits} />
        <button type="button">Elsewhere</button>
      </>,
    );
    const user = userEvent.setup();
    for (const name of [/Due date/, /Fruit/]) {
      const trigger = screen.getByRole('button', { name });
      await user.click(trigger);
      expect(trigger.getAttribute('aria-expanded')).toBe('true');
      await user.click(screen.getByRole('button', { name: 'Elsewhere' }));
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
    }
    unmount();
  });

  it('Tree reports the open branches', async () => {
    const onExpandedChange = vi.fn<NonNullable<TreeProps['onExpandedChange']>>();
    const { unmount } = render(
      <Tree aria-label="Files" items={files} onExpandedChange={onExpandedChange} />,
    );
    await userEvent.setup().click(screen.getByText('src'));
    expect(onExpandedChange).toHaveBeenCalledWith(['src']);
    unmount();
  });

  it('has no axe violations', async () => {
    const { container, unmount } = render(
      <>
        <NumberInput aria-label="Quantity" defaultValue={1} />
        <PasswordInput aria-label="Password" />
        <OtpInput aria-label="Code" />
        <InputGroup role="group" aria-label="Price">
          <InputGroupAddon>€</InputGroupAddon>
          <input aria-label="Amount" />
        </InputGroup>
        <Fieldset legend="Address">
          <input aria-label="Street" />
        </Fieldset>
        <Listbox aria-label="Fruit" items={fruits} />
        <MultiSelect label="Fruits" items={fruits} />
        <Calendar defaultValue="2026-03-05" />
        <DatePicker label="Due date" />
        <FileUpload label="Attachments" />
        <Tree aria-label="Files" items={files} defaultExpanded={['src']} />
        <MeterGroup aria-label="Storage" items={usage} />
        <AvatarGroup aria-label="Team" items={team} max={2} />
        <Toolbar aria-label="Format">{format}</Toolbar>
        <Splitter start="One" end="Two" />
        <ScrollTop threshold={0} />
      </>,
    );
    await expectNoA11yViolations(container);
    unmount();
  });

  it('open panels have no axe violations', async () => {
    const { container, unmount } = render(<DatePicker label="Due date" />);
    await userEvent.setup().click(screen.getByRole('button', { name: /Due date/ }));
    await expectNoA11yViolations(container);
    unmount();
    const second = render(<MultiSelect label="Fruit" items={fruits} />);
    await userEvent.setup().click(screen.getByRole('button', { name: /Fruit/ }));
    await expectNoA11yViolations(second.container);
    second.unmount();
  });
});
