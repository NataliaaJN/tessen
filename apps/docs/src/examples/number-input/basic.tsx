import { NumberInput, Stack } from '@tessen-ui/react';
import { useState } from 'react';

export default function Example() {
  const [quantity, setQuantity] = useState<number | null>(2);
  return (
    <Stack gap="2">
      <NumberInput
        aria-label="Quantity"
        min={0}
        max={10}
        value={quantity}
        onValueChange={setQuantity}
      />
      <span>Quantity: {quantity ?? 'empty'}</span>
    </Stack>
  );
}
