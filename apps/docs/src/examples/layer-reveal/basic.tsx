import { LayerReveal } from '@tessen-ui/react';

const items = [
  { value: 'base', title: 'Foundations', description: 'Tokens and type.' },
  { value: 'material', title: 'Materials', description: 'Surfaces and light.' },
  { value: 'experience', title: 'Experience', description: 'What people touch.' },
];

export default function Example() {
  return <LayerReveal items={items} />;
}
