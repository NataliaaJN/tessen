import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from '@tessen-ui/react';

export default function Example() {
  return (
    <Drawer>
      <DrawerTrigger>
        Open filters
      </DrawerTrigger>
      <DrawerContent side="end">
        <DrawerTitle>Filters</DrawerTitle>
        <DrawerDescription>Narrow down the results.</DrawerDescription>
        <DrawerClose>
          Close
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}
