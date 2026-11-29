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
import { userEvent } from '@testing-library/user-event';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { h, type Component } from 'vue';
import { vueAdapter, type VueAdapterOptions } from '../../test/adapter.js';
import { TAvatarGroup } from './avatar-group/index.js';
import { TCalendar } from './calendar/index.js';
import { TDatePicker } from './date-picker/index.js';
import {
  TContextMenu,
  TContextMenuContent,
  TContextMenuItem,
  TContextMenuSeparator,
  TContextMenuTrigger,
} from './dropdown-menu/index.js';
import { TFieldset } from './fieldset/index.js';
import { TFileUpload } from './file-upload/index.js';
import { TInputGroup, TInputGroupAddon } from './input-group/index.js';
import { TListbox } from './listbox/index.js';
import { TMeterGroup } from './meter-group/index.js';
import { TMultiSelect } from './multi-select/index.js';
import { TNumberInput } from './number-input/index.js';
import { TOtpInput } from './otp-input/index.js';
import { TPasswordInput } from './password-input/index.js';
import { TScrollTop } from './scroll-top/index.js';
import { TSplitter } from './splitter/index.js';
import { TToolbar, TToolbarSeparator } from './toolbar/index.js';
import { TTree } from './tree/index.js';

enableAutoUnmount(afterEach);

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

const format = () => [
  h('button', { type: 'button', 'data-id': 'a' }, 'Bold'),
  h('button', { type: 'button', 'data-id': 'b' }, 'Italic'),
  h(TToolbarSeparator),
  h('button', { type: 'button', 'data-id': 'c' }, 'Underline'),
];
const Toolbar = (props: Record<string, unknown>) => h(TToolbar, props, format);

const adapter = (component: Component, options: VueAdapterOptions = {}) =>
  vueAdapter('Vue (VTU)', component, { labelAs: 'none', ...options });
const valueEvent = 'onUpdate:modelValue';
// These wrappers put the consumer's `aria-label` on the input and `class` on the wrapper.

runContract(numberInputContract, adapter(TNumberInput, { valueEvent }));
runContract(passwordInputContract, adapter(TPasswordInput, { valueEvent }));
runContract(otpInputContract, adapter(TOtpInput, { valueEvent }));
runContract(inputGroupContract, vueAdapter('Vue (VTU)', TInputGroup));
runContract(fieldsetContract, vueAdapter('Vue (VTU)', TFieldset));
runContract(listboxContract, adapter(TListbox, { props: { items: fruits } }));
runContract(
  multiSelectContract,
  adapter(TMultiSelect, { props: { items: fruits, label: 'Fruit' } }),
);
runContract(calendarContract, adapter(TCalendar, { valueEvent }));
runContract(datePickerContract, adapter(TDatePicker, { valueEvent, props: { label: 'Due date' } }));
runContract(fileUploadContract, adapter(TFileUpload));
runContract(treeContract, adapter(TTree, { valueEvent, props: { items: files } }));
runContract(meterGroupContract, adapter(TMeterGroup, { props: { items: usage } }));
runContract(avatarGroupContract, adapter(TAvatarGroup, { props: { items: team } }));
runContract(toolbarContract, adapter(Toolbar));
runContract(splitterContract, adapter(TSplitter, { valueEvent: 'onUpdate:size' }));
runContract(scrollTopContract, adapter(TScrollTop));

function mountMenu(props: Record<string, unknown>, cls?: string) {
  return mount(TContextMenu, {
    props: props as never,
    slots: {
      default: () => [
        h(TContextMenuTrigger, { class: cls }, () => 'Right click here'),
        h(TContextMenuContent, null, () => [
          h(TContextMenuItem, { value: 'edit' }, () => 'Edit'),
          h(TContextMenuItem, { value: 'duplicate', disabled: true }, () => 'Duplicate'),
          h(TContextMenuSeparator),
          h(TContextMenuItem, { value: 'delete' }, () => 'Delete'),
        ]),
      ],
    },
    attachTo: document.body,
  });
}
const menuAdapter: Adapter = {
  name: 'Vue (VTU)',
  mount(neutral) {
    const wrapper = mountMenu({ ...neutral.extra }, neutral.class);
    return {
      root: document.body.querySelector<HTMLElement>('.t-context-menu__trigger')!,
      clicks: () => 0,
      unmount: () => wrapper.unmount(),
    };
  },
};
runContract(contextMenuContract, menuAdapter);

const q = <E extends Element = HTMLElement>(selector: string) =>
  document.body.querySelector<E & HTMLElement>(selector)!;

describe('form batch · behaviour', () => {
  it('TContextMenu opens on right click', async () => {
    mountMenu({});
    q('.t-context-menu__trigger').dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true }),
    );
    await expect.poll(() => document.body.querySelector('[role="menu"]')).not.toBeNull();
  });

  it('TNumberInput accepts typed numbers and clamps them on blur', async () => {
    const wrapper = mount(TNumberInput, {
      props: { max: 10 },
      attrs: { 'aria-label': 'Quantity' },
      attachTo: document.body,
    });
    const input = q<HTMLInputElement>('input');
    const user = userEvent.setup();
    await user.type(input, '25');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([25]);
    await user.tab();
    expect(input.value).toBe('10');
    await user.clear(input);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null]);
  });

  it('TNumberInput follows a controlled value', async () => {
    const wrapper = mount(TNumberInput, { props: { modelValue: 1 } });
    await wrapper.setProps({ modelValue: 7 });
    expect(wrapper.get('input').element.value).toBe('7');
  });

  it('TOtpInput fills every box from a paste and reports completion', async () => {
    const wrapper = mount(TOtpInput, {
      props: { length: 4 },
      attrs: { 'aria-label': 'Code' },
      attachTo: document.body,
    });
    const user = userEvent.setup();
    await user.click(q('.t-otp__box'));
    await user.paste('12-34');
    expect(wrapper.emitted('complete')).toEqual([['1234']]);
  });

  it('TOtpInput replaces the character of a filled box', async () => {
    const wrapper = mount(TOtpInput, {
      props: { length: 3, defaultValue: '123' },
      attachTo: document.body,
    });
    const user = userEvent.setup();
    await user.click(q('.t-otp__box:nth-child(2)'));
    await user.keyboard('9');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['193']);
  });

  it('TFileUpload lists accepted files, refuses the rest and removes', async () => {
    const wrapper = mount(TFileUpload, {
      props: { label: 'Attachments', multiple: true, accept: '.txt' },
      attachTo: document.body,
    });
    const user = userEvent.setup({ applyAccept: false });
    await user.upload(q<HTMLInputElement>('input[type="file"]'), [
      new File(['a'], 'notes.txt', { type: 'text/plain' }),
      new File(['b'], 'photo.png', { type: 'image/png' }),
    ]);
    expect(wrapper.get('.t-file-upload__name').text()).toBe('notes.txt');
    expect(wrapper.get('.t-file-upload__error').text()).toBe(
      'photo.png: this file type is not accepted',
    );
    expect(wrapper.emitted('reject')).toHaveLength(1);
    await expectNoA11yViolations(wrapper.element);
    await user.click(q('.t-file-upload__remove'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[]]);
  });

  it('TDatePicker and TMultiSelect close when the pointer goes elsewhere', async () => {
    mount(
      {
        render: () => [
          h(TDatePicker, { label: 'Due date' }),
          h(TMultiSelect, { label: 'Fruit', items: fruits }),
          h('button', { type: 'button', id: 'elsewhere' }, 'Elsewhere'),
        ],
      },
      { attachTo: document.body },
    );
    const user = userEvent.setup();
    for (const selector of ['.t-date-picker__trigger', '.t-multi-select__trigger']) {
      await user.click(q(selector));
      expect(q(selector).getAttribute('aria-expanded')).toBe('true');
      await user.click(q('#elsewhere'));
      expect(q(selector).getAttribute('aria-expanded')).toBe('false');
    }
  });

  it('TTree reports the open branches', async () => {
    const wrapper = mount(TTree, { props: { items: files }, attachTo: document.body });
    await userEvent.setup().click(q('.t-tree__row'));
    expect(wrapper.emitted('update:expanded')).toEqual([[['src']]]);
  });

  it('has no axe violations', async () => {
    mount(
      {
        render: () => [
          h(TNumberInput, { 'aria-label': 'Quantity', defaultValue: 1 }),
          h(TPasswordInput, { 'aria-label': 'Password' }),
          h(TOtpInput, { 'aria-label': 'Code' }),
          h(TInputGroup, { role: 'group', 'aria-label': 'Price' }, () => [
            h(TInputGroupAddon, null, () => '€'),
            h('input', { 'aria-label': 'Amount' }),
          ]),
          h(TFieldset, { legend: 'Address' }, () => h('input', { 'aria-label': 'Street' })),
          h(TListbox, { 'aria-label': 'Fruit', items: fruits }),
          h(TMultiSelect, { label: 'Fruits', items: fruits }),
          h(TCalendar, { defaultValue: '2026-03-05' }),
          h(TDatePicker, { label: 'Due date' }),
          h(TFileUpload, { label: 'Attachments' }),
          h(TTree, { 'aria-label': 'Files', items: files, defaultExpanded: ['src'] }),
          h(TMeterGroup, { 'aria-label': 'Storage', items: usage }),
          h(TAvatarGroup, { 'aria-label': 'Team', items: team, max: 2 }),
          h(TToolbar, { 'aria-label': 'Format' }, format),
          h(TSplitter, null, { start: () => 'One', end: () => 'Two' }),
          h(TScrollTop, { threshold: 0 }),
        ],
      },
      { attachTo: document.body },
    );
    await expectNoA11yViolations(document.body);
  });

  it('open panels have no axe violations', async () => {
    mount(
      {
        render: () => [
          h(TDatePicker, { label: 'Due date' }),
          h(TMultiSelect, { label: 'Fruit', items: fruits }),
        ],
      },
      { attachTo: document.body },
    );
    const user = userEvent.setup();
    for (const selector of ['.t-date-picker__trigger', '.t-multi-select__trigger']) {
      await user.click(q(selector));
      await expectNoA11yViolations(document.body);
    }
  });
});
