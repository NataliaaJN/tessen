import { HoldButton } from '@tessen-ui/react';
import { useState } from 'react';

export default function Example() {
  const [deleted, setDeleted] = useState(0);
  return (
    <>
      <HoldButton tone="danger" onConfirm={() => setDeleted(deleted + 1)}>
        Hold to delete
      </HoldButton>
      <p aria-live="polite">Confirmed: {deleted}</p>
    </>
  );
}
