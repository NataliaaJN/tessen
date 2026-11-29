import { Button, Input, InputGroup, InputGroupAddon, Stack } from '@tessen-ui/react';

export default function Example() {
  return (
    <Stack gap="3">
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <Input aria-label="Domain" placeholder="example.com" />
      </InputGroup>
      <InputGroup>
        <Input aria-label="Coupon" placeholder="Coupon code" />
        <Button variant="secondary">Apply</Button>
      </InputGroup>
    </Stack>
  );
}
