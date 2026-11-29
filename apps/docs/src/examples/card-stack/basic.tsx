import { CardStack } from '@tessen-ui/react';

const items = [{"value":"cover","title":"New cover proposal","description":"1 min ago"},{"value":"type","title":"Comments on the type","description":"2 min ago"},{"value":"ready","title":"The review is ready","description":"3 min ago"}];

export default function Example() {
  return <CardStack items={items} />;
}
