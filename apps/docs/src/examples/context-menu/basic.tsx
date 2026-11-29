import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@tessen-ui/react';
import { useState } from 'react';

export default function Example() {
  const [last, setLast] = useState('nothing yet');
  return (
    <ContextMenu onSelect={setLast}>
      <ContextMenuTrigger style={{ padding: '2rem', border: '1px dashed' }}>
        Right click here. Last action: {last}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem value="rename">Rename</ContextMenuItem>
        <ContextMenuItem value="duplicate">Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem value="delete">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
