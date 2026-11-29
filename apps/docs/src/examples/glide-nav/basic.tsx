import { GlideNav } from '@tessen-ui/react';

const items = [{"value":"ideas","label":"Ideas"},{"value":"doing","label":"In progress"},{"value":"done","label":"Done"}];

export default function Example() {
  return <GlideNav aria-label="Board" items={items} />;
}
