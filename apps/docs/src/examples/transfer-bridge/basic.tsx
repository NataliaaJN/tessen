import { TransferBridge } from '@tessen-ui/react';

const items = [
  { value: 'doc', label: 'Document', icon: '📄' },
  { value: 'image', label: 'Image', icon: '🖼️' },
  { value: 'layers', label: 'Layers', icon: '🗂️' },
  { value: 'note', label: 'Note', icon: '📝' },
];

export default function Example() {
  return <TransferBridge items={items} />;
}
