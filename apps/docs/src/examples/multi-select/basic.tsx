import { MultiSelect } from '@tessen-ui/react';
import { useState } from 'react';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
  { value: 'mango', label: 'Mango' },
];

export default function Example() {
  const [chosen, setChosen] = useState(['apple']);
  return <MultiSelect label="Fruits" items={fruits} value={chosen} onValueChange={setChosen} />;
}
