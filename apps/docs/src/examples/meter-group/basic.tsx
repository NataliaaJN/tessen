import { MeterGroup } from '@tessen-ui/react';

const usage = [
  { label: 'Photos', value: 42 },
  { label: 'Video', value: 28, tone: 'warning' as const },
  { label: 'Documents', value: 12, tone: 'success' as const },
];

export default function Example() {
  return <MeterGroup aria-label="Storage used" items={usage} />;
}
