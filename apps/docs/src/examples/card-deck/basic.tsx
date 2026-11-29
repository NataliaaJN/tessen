import { CardDeck } from '@tessen-ui/react';

const items = [
  { value: 'idea', title: 'Idea', description: 'Drag me away' },
  { value: 'form', title: 'Form', description: 'Then the next one' },
  { value: 'detail', title: 'Detail', description: 'Flick or drag' },
  { value: 'ship', title: 'Ship', description: 'Round we go' },
];

export default function Example() {
  return <CardDeck items={items} />;
}
