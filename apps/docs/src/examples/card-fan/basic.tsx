import { CardFan } from '@tessen-ui/react';

const items = [{"value":"idea","label":"Idea","icon":"💡"},{"value":"form","label":"Form","icon":"📐"},{"value":"detail","label":"Detail","icon":"🔍"}];

export default function Example() {
  return <CardFan aria-label="Hand" items={items} />;
}
