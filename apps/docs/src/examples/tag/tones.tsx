import { Stack, Tag } from '@tessen-ui/react';

export default function Example() {
  return (
    <Stack direction="horizontal" gap="2" wrap>
      <Tag>Neutral</Tag>
      <Tag tone="brand">Brand</Tag>
      <Tag tone="success">Success</Tag>
      <Tag tone="warning">Warning</Tag>
      <Tag tone="danger" removable removeLabel="Remove Danger">
        Danger
      </Tag>
    </Stack>
  );
}
