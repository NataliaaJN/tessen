import { Calendar, Stack } from '@tessen-ui/react';
import { useState } from 'react';

export default function Example() {
  const [date, setDate] = useState('2026-03-12');
  return (
    <Stack gap="2">
      <Calendar value={date} onValueChange={setDate} min="2026-03-01" max="2026-04-30" />
      <span>Selected: {date}</span>
    </Stack>
  );
}
