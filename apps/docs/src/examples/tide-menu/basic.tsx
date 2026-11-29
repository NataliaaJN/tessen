import { TideMenu } from '@tessen-ui/react';

const items = [
  { value: 'write', title: 'Write', description: 'Give an idea room.', icon: '✏️' },
  { value: 'color', title: 'Color', description: 'Set the mood.', icon: '🎨' },
  { value: 'sound', title: 'Sound', description: 'Add a rhythm.', icon: '🎵' },
];

export default function Example() {
  return <TideMenu items={items} />;
}
