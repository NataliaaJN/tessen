import { Rating, Stack } from '@tessen-ui/react';
import { useState } from 'react';

export default function Example() {
  const [stars, setStars] = useState(3);
  return (
    <Stack gap="4">
      <Stack gap="1">
        <span>Rate your order: {stars} of 5</span>
        <Rating aria-label="Rate your order" value={stars} onValueChange={setStars} />
      </Stack>
      <Stack gap="1">
        <span>Average from other buyers (read only)</span>
        <Rating aria-label="Average" readOnly defaultValue={4} size="sm" />
      </Stack>
    </Stack>
  );
}
