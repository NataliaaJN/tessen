import { BeamLink } from '@tessen-ui/react';

const items = [
  { value: 'mail', label: 'Mail', icon: '✉️' },
  { value: 'files', label: 'Files', icon: '📁' },
  { value: 'chat', label: 'Chat', icon: '💬' },
];

export default function Example() {
  return <BeamLink items={items} hub="Inbox" />;
}
