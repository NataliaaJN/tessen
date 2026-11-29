import { AvatarGroup } from '@tessen-ui/react';

const team = [
  { name: 'Ada Lovelace' },
  { name: 'Alan Turing' },
  { name: 'Grace Hopper' },
  { name: 'Katherine Johnson' },
  { name: 'Margaret Hamilton' },
];

export default function Example() {
  return <AvatarGroup aria-label="Project team" items={team} max={3} />;
}
