import { FlipGrid } from '@tessen-ui/react';

const items = [
  { value: 'paper', label: 'Paper', group: 'Matter' },
  { value: 'glass', label: 'Glass', group: 'Matter' },
  { value: 'metal', label: 'Metal', group: 'Matter' },
  { value: 'stone', label: 'Stone', group: 'Matter' },
  { value: 'grid', label: 'Grid', group: 'Form' },
  { value: 'type', label: 'Type', group: 'Form' },
  { value: 'line', label: 'Line', group: 'Form' },
  { value: 'curve', label: 'Curve', group: 'Form' },
];

export default function Example() {
  return <FlipGrid items={items} columnOptions={[4, 3, 2]} />;
}
