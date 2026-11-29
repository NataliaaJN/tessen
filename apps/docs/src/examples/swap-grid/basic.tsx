import { SwapGrid } from '@tessen-ui/react';

const items = [
  { value: 'notes', label: 'Notes', icon: '📝' },
  { value: 'music', label: 'Music', icon: '🎧' },
  { value: 'photos', label: 'Photos', icon: '📷' },
  { value: 'map', label: 'Map', icon: '🧭' },
  { value: 'chat', label: 'Chat', icon: '💬' },
  { value: 'files', label: 'Files', icon: '📁' },
];

export default function Example() {
  return <SwapGrid items={items} />;
}
