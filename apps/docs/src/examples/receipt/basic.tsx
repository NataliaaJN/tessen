import { Receipt } from '@tessen-ui/react';

const items = [{"value":"plan","title":"Pro plan","description":"192.00"},{"value":"total","title":"Total paid","description":"230.40"}];

export default function Example() {
  return <Receipt title="Receipt" items={items} />;
}
