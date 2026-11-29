import { ProcessRing } from '@tessen-ui/react';

const items = [
  { value: 'plan', label: 'Prepare', icon: '📄' },
  { value: 'review', label: 'Review', icon: '👀' },
  { value: 'approve', label: 'Approve', icon: '✅' },
  { value: 'send', label: 'Send', icon: '📨' },
];

export default function Example() {
  return <ProcessRing items={items} />;
}
