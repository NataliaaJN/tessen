import { ExpandingCards } from '@tessen-ui/react';

const items = [
  { value: 'research', title: 'Research', description: 'Look closely before drawing.' },
  { value: 'sketch', title: 'Sketch', description: 'Try many, keep few.' },
  { value: 'build', title: 'Build', description: 'Make it real and test it.' },
  { value: 'ship', title: 'Ship', description: 'Let people use it.' },
];

export default function Example() {
  return <ExpandingCards items={items} />;
}
