import { ProgressCarousel } from '@tessen-ui/react';

const items = [
  { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
  { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
  { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
];

export default function Example() {
  return <ProgressCarousel items={items} />;
}
