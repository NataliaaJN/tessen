import { Splitter } from '@tessen-ui/react';
import { useState } from 'react';

export default function Example() {
  const [size, setSize] = useState(35);
  return (
    <Splitter
      size={size}
      onSizeChange={setSize}
      min={20}
      max={80}
      start={<p style={{ padding: '0 1rem' }}>Navigation ({size}%)</p>}
      end={<p style={{ padding: '0 1rem' }}>Content</p>}
    />
  );
}
