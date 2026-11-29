import { DatePicker } from '@tessen-ui/react';
import { useState } from 'react';

export default function Example() {
  const [date, setDate] = useState('');
  return <DatePicker label="Delivery date" value={date} onValueChange={setDate} />;
}
