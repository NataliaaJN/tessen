import { Tree } from '@tessen-ui/react';

const files = [
  {
    value: 'src',
    label: 'src',
    children: [
      { value: 'app', label: 'App' },
      { value: 'main', label: 'main' },
    ],
  },
  { value: 'readme', label: 'README' },
];

export default function Example() {
  return <Tree aria-label="Project files" items={files} defaultExpanded={['src']} />;
}
