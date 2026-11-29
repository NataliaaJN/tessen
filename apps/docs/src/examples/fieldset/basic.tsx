import { Field, FieldLabel, Fieldset, Input } from '@tessen-ui/react';

export default function Example() {
  return (
    <Fieldset legend="Shipping address">
      <Field>
        <FieldLabel>Street</FieldLabel>
        <Input autoComplete="street-address" />
      </Field>
      <Field>
        <FieldLabel>City</FieldLabel>
        <Input autoComplete="address-level2" />
      </Field>
    </Fieldset>
  );
}
