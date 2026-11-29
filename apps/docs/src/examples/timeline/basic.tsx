import { Timeline, TimelineItem } from '@tessen-ui/react';

export default function Example() {
  return (
    <Timeline aria-label="Release history">
      <TimelineItem title="Released" time="Today" tone="success">
        Version 1.2 is live.
      </TimelineItem>
      <TimelineItem title="Reviewed" time="Yesterday" tone="brand">
        Two approvals.
      </TimelineItem>
      <TimelineItem title="Opened" time="Monday" />
    </Timeline>
  );
}
