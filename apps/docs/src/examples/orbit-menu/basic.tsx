import { OrbitMenu } from '@tessen-ui/react';

const items = [{"value":"draw","label":"Draw","icon":"✏️"},{"value":"save","label":"Save","icon":"💾"},{"value":"color","label":"Color","icon":"🎨"},{"value":"sort","label":"Sort","icon":"🗂️"}];

export default function Example() {
  return <OrbitMenu items={items} />;
}
