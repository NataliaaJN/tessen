import { Magnifier } from '@tessen-ui/react';

export default function Example() {
  return (
    <Magnifier>
      <div style={{ display: 'grid', gap: 8, textAlign: 'center' }}>
        <strong>Study of forms</strong>
        <span>● ▲ ■ ◆ ○ △ □ ◇</span>
        <small>Fine print worth a closer look</small>
      </div>
    </Magnifier>
  );
}
