import { expectNoA11yViolations, runContract } from '@tessen-ui/contract-runner';
import {
  drawerContract,
  ratingContract,
  segmentedControlContract,
  stepperContract,
  tagContract,
  timelineContract,
} from '@tessen-ui/core';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { vueAdapter } from '../../test/adapter.js';
import {
  TDrawer,
  TDrawerClose,
  TDrawerContent,
  TDrawerDescription,
  TDrawerTitle,
  TDrawerTrigger,
} from './drawer/index.js';
import { TRating } from './rating/index.js';
import { TSegmentedControl, TSegmentedControlItem } from './segmented-control/index.js';
import { TStepper } from './stepper/index.js';
import { TTag } from './tag/index.js';
import { TTimeline, TTimelineItem } from './timeline/index.js';

const steps = [{ title: 'Account' }, { title: 'Profile' }, { title: 'Review' }];

const segments = () => [
  h(TSegmentedControlItem, { value: 'list' }, () => 'List'),
  h(TSegmentedControlItem, { value: 'board' }, () => 'Board'),
  h(TSegmentedControlItem, { value: 'calendar', disabled: true }, () => 'Calendar'),
];
const Segmented = (props: Record<string, unknown>) => h(TSegmentedControl, props, segments);
const event = () => h(TTimelineItem, { title: 'Released', time: 'Today' }, () => 'Notes');
const Timeline = (props: Record<string, unknown>) => h(TTimeline, props, event);

runContract(tagContract, vueAdapter('Vue (VTU)', TTag));
runContract(
  ratingContract,
  vueAdapter('Vue (VTU)', TRating, { labelAs: 'none', valueEvent: 'onUpdate:modelValue' }),
);
runContract(
  segmentedControlContract,
  vueAdapter('Vue (VTU)', Segmented, { labelAs: 'none', valueEvent: 'onUpdate:modelValue' }),
);
runContract(
  stepperContract,
  vueAdapter('Vue (VTU)', TStepper, { labelAs: 'none', props: { steps } }),
);
runContract(timelineContract, vueAdapter('Vue (VTU)', Timeline, { labelAs: 'none' }));

function mountDrawer(
  props: Record<string, unknown>,
  emitted: (string | boolean)[] = [],
  cls?: string,
) {
  return mount(TDrawer, {
    props: {
      ...props,
      'onUpdate:open': (open?: boolean) => {
        if (open !== undefined) emitted.push(open);
      },
    } as never,
    slots: {
      default: () => [
        h(TDrawerTrigger, { class: cls }, () => 'Open'),
        h(TDrawerContent, null, () => [
          h(TDrawerTitle, null, () => 'Delete item'),
          h(TDrawerDescription, null, () => 'This cannot be undone.'),
          h('button', { type: 'button' }, 'Inside'),
          h(TDrawerClose, null, () => 'Close'),
        ]),
      ],
    },
    attachTo: document.body,
  });
}

runContract(drawerContract, {
  name: 'Vue (VTU)',
  mount(neutral) {
    const emitted: (string | boolean)[] = [];
    const wrapper = mountDrawer({ ...neutral.extra }, emitted, neutral.class);
    return {
      root: document.body.querySelector<HTMLElement>('.t-dialog__trigger')!,
      clicks: () => 0,
      emitted: () => emitted,
      unmount: () => wrapper.unmount(),
    };
  },
});

describe('new batch · behaviour and axe', () => {
  it('TTag emits remove', async () => {
    const wrapper = mount(TTag, { props: { removable: true }, slots: { default: 'x' } });
    await wrapper.get('button').trigger('click');
    expect(wrapper.emitted('remove')).toHaveLength(1);
    wrapper.unmount();
  });

  it('has no axe violations', async () => {
    const wrapper = mount(
      {
        render: () => [
          h(TTag, { removable: true, removeLabel: 'Remove x' }, () => 'x'),
          h(TRating, { 'aria-label': 'Quality', defaultValue: 2 }),
          h(TRating, { 'aria-label': 'Average', readOnly: true, defaultValue: 4 }),
          h(TSegmentedControl, { 'aria-label': 'View', defaultValue: 'list' }, segments),
          h(TStepper, { 'aria-label': 'Sign up', steps, current: 1 }),
          h(TTimeline, { 'aria-label': 'History' }, event),
        ],
      },
      { attachTo: document.body },
    );
    await expectNoA11yViolations(document.body);
    wrapper.unmount();
  });

  it('TDrawer open has no axe violations', async () => {
    const wrapper = mountDrawer({ defaultOpen: true });
    await expect.poll(() => document.body.querySelector('[role="dialog"]')).not.toBeNull();
    await expectNoA11yViolations(document.body);
    wrapper.unmount();
  });
});
