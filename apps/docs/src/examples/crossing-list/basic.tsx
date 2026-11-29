import { CrossingList } from '@tessen-ui/react';

const items = [
  { value: 'research', label: 'Research' },
  { value: 'prototype', label: 'Prototype' },
  { value: 'polish', label: 'Polish' },
];

export default function Example() {
  return <CrossingList items={items} />;
}
