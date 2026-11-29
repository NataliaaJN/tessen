import { SortableList } from '@tessen-ui/react';

const items = [{"value":"design","label":"Design"},{"value":"build","label":"Build"},{"value":"review","label":"Review"}];

export default function Example() {
  return <SortableList items={items} />;
}
