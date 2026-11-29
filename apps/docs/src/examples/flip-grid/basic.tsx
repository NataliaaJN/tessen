import { FlipGrid } from '@tessen-ui/react';

const items = [{"value":"paper","label":"Paper","group":"Matter"},{"value":"glass","label":"Glass","group":"Matter"},{"value":"grid","label":"Grid","group":"Form"},{"value":"type","label":"Type","group":"Form"}];

export default function Example() {
  return <FlipGrid items={items} />;
}
