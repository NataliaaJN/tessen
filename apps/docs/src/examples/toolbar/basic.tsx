import { Button, Toolbar, ToolbarSeparator } from '@tessen-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="Text format">
      <Button variant="ghost" size="sm">
        Bold
      </Button>
      <Button variant="ghost" size="sm">
        Italic
      </Button>
      <ToolbarSeparator />
      <Button variant="ghost" size="sm">
        Link
      </Button>
    </Toolbar>
  );
}
