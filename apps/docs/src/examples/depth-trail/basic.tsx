import { DepthTrail } from '@tessen-ui/react';

const items = [
  { value: 'collection', title: 'Collection', description: 'A level to discover.', icon: '📁' },
  { value: 'materials', title: 'Materials', description: 'One step deeper.', icon: '🧱' },
  { value: 'piece', title: 'Porcelain', description: 'You reached the piece.', icon: '🏺' },
];

export default function Example() {
  return <DepthTrail items={items} />;
}
