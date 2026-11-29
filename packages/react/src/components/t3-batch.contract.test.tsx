import { expectNoA11yViolations, runContract } from '@tessen-ui/contract-runner';
import {
  drawerContract,
  ratingContract,
  segmentedControlContract,
  stepperContract,
  tagContract,
  timelineContract,
} from '@tessen-ui/core';
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { reactAdapter } from '../../test/adapter.tsx';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  type DrawerProps,
} from './drawer/index.ts';
import { Rating } from './rating/index.ts';
import {
  SegmentedControl,
  SegmentedControlItem,
  type SegmentedControlProps,
} from './segmented-control/index.ts';
import { Stepper } from './stepper/index.ts';
import { Tag } from './tag/index.ts';
import { Timeline, TimelineItem, type TimelineProps } from './timeline/index.ts';

const steps = [{ title: 'Account' }, { title: 'Profile' }, { title: 'Review' }];

function Segmented(props: SegmentedControlProps) {
  return (
    <SegmentedControl {...props}>
      <SegmentedControlItem value="list">List</SegmentedControlItem>
      <SegmentedControlItem value="board">Board</SegmentedControlItem>
      <SegmentedControlItem value="calendar" disabled>
        Calendar
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

function History(props: TimelineProps) {
  return (
    <Timeline {...props}>
      <TimelineItem title="Released" time="Today">
        Notes
      </TimelineItem>
    </Timeline>
  );
}

runContract(tagContract, reactAdapter('React (RTL)', Tag as never));
runContract(
  ratingContract,
  reactAdapter('React (RTL)', Rating as never, { labelAs: 'none', valueEvent: 'onValueChange' }),
);
runContract(
  segmentedControlContract,
  reactAdapter('React (RTL)', Segmented as never, {
    labelAs: 'none',
    valueEvent: 'onValueChange',
  }),
);
runContract(
  stepperContract,
  reactAdapter('React (RTL)', Stepper as never, { labelAs: 'none', props: { steps } }),
);
runContract(timelineContract, reactAdapter('React (RTL)', History as never, { labelAs: 'none' }));

function DrawerFixture({ cls, ...props }: DrawerProps & { cls?: string }) {
  return (
    <Drawer {...props}>
      <DrawerTrigger className={cls}>Open</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Delete item</DrawerTitle>
        <DrawerDescription>This cannot be undone.</DrawerDescription>
        <button type="button">Inside</button>
        <DrawerClose>Close</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}

runContract(drawerContract, {
  name: 'React (RTL)',
  mount(neutral) {
    const emitted: (string | boolean)[] = [];
    const result = render(
      <DrawerFixture
        {...(neutral.extra as DrawerProps)}
        cls={neutral.class}
        onOpenChange={(open) => emitted.push(open)}
      />,
    );
    return {
      root: document.body.querySelector<HTMLElement>('.t-dialog__trigger')!,
      clicks: () => 0,
      emitted: () => emitted,
      unmount: () => result.unmount(),
    };
  },
});

describe('new batch · behaviour and axe', () => {
  it('Tag calls onRemove', () => {
    const onRemove = vi.fn();
    const result = render(
      <Tag removable onRemove={onRemove}>
        x
      </Tag>,
    );
    fireEvent.click(result.container.querySelector('button')!);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('has no axe violations', async () => {
    render(
      <>
        <Tag removable removeLabel="Remove x">
          x
        </Tag>
        <Rating aria-label="Quality" defaultValue={2} />
        <Rating aria-label="Average" readOnly defaultValue={4} />
        <Segmented aria-label="View" defaultValue="list" />
        <Stepper aria-label="Sign up" steps={steps} current={1} />
        <History aria-label="History" />
      </>,
    );
    await expectNoA11yViolations(document.body);
  });

  it('an open Drawer has no axe violations', async () => {
    render(<DrawerFixture defaultOpen />);
    await expect.poll(() => document.body.querySelector('[role="dialog"]')).not.toBeNull();
    await expectNoA11yViolations(document.body);
  });
});
