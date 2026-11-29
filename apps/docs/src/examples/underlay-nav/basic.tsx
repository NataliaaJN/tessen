import { UnderlayNav } from '@tessen-ui/react';

const items = [{"value":"idea","label":"Idea","icon":"💡"},{"value":"form","label":"Form","icon":"📐"},{"value":"detail","label":"Detail","icon":"🔍"},{"value":"ship","label":"Ship","icon":"📦"}];

export default function Example() {
  return <UnderlayNav label="Menu" items={items}>Page content</UnderlayNav>;
}
