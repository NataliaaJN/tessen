import { Field, FieldDescription, FieldLabel, PasswordInput } from '@tessen-ui/react';

export default function Example() {
  return (
    <Field>
      <FieldLabel>New password</FieldLabel>
      <PasswordInput autoComplete="new-password" />
      <FieldDescription>At least 12 characters.</FieldDescription>
    </Field>
  );
}
