import { Card, FlipCard } from '@tessen-ui/react';

export default function Example() {
  return <FlipCard front={<Card>Front</Card>} back={<Card>Back</Card>} />;
}
