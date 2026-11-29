import { Listbox } from '@tessen-ui/react';
import { useState } from 'react';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
  { value: 'mango', label: 'Mango' },
];

export default function Example() {
  const [chosen, setChosen] = useState<string | string[]>('apple');
  return <Listbox aria-label="Fruit" items={fruits} value={chosen} onValueChange={setChosen} />;
}
