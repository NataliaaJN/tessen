import { Card, Reveal } from '@tessen-ui/react';

export default function Example() {
  return (
    <Reveal stagger>
      <Card>Observe</Card>
      <Card>Organise</Card>
      <Card>Review</Card>
    </Reveal>
  );
}
