import { ThumbnailCarousel } from '@tessen-ui/react';

const items = [
  { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
  { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
  { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
  { value: 'workshop', title: 'Workshop', description: 'Tools and materials.', icon: '🛠️' },
  { value: 'terrace', title: 'Terrace', description: 'Fresh air for a break.', icon: '🌅' },
];

export default function Example() {
  return <ThumbnailCarousel items={items} />;
}
