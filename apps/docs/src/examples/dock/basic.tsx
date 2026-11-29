import { Dock } from '@tessen-ui/react';

const items = [{"value":"draw","label":"Draw","icon":"✏️"},{"value":"save","label":"Save","icon":"💾"},{"value":"color","label":"Color","icon":"🎨"}];

export default function Example() {
  return <Dock aria-label="Tools" items={items} />;
}
