import { Stepper } from '@tessen-ui/react';

const steps = [
  { title: 'Account', description: 'Email and password' },
  { title: 'Profile' },
  { title: 'Review' },
];

export default function Example() {
  return <Stepper aria-label="Sign up" steps={steps} current={1} />;
}
