import { OrbitMenu } from '@tessen-ui/react';

const items = [{"value":"draw","label":"Draw","icon":"✏️"},{"value":"save","label":"Save","icon":"💾"},{"value":"color","label":"Color","icon":"🎨"}];

export default function Example() {
  return <OrbitMenu items={items} />;
}
