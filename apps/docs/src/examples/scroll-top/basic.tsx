import { ScrollTop } from '@tessen-ui/react';

const lines = Array.from({ length: 30 }, (_, i) => `Line ${i + 1}`);

export default function Example() {
  return (
    <div id="scroll-demo" style={{ blockSize: '14rem', overflow: 'auto' }}>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <ScrollTop target="#scroll-demo" threshold={80} placement="sticky" />
    </div>
  );
}
