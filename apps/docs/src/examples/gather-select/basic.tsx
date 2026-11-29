import { GatherSelect } from '@tessen-ui/react';

const items = [
  { value: 'one', label: 'Study 1', icon: '🔶' },
  { value: 'two', label: 'Study 2', icon: '🔷' },
  { value: 'three', label: 'Study 3', icon: '🟢' },
  { value: 'four', label: 'Study 4', icon: '🟣' },
];

export default function Example() {
  return <GatherSelect items={items} />;
}
