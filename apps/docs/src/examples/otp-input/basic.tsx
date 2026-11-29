import { OtpInput, Stack } from '@tessen-ui/react';
import { useState } from 'react';

export default function Example() {
  const [code, setCode] = useState('');
  return (
    <Stack gap="2">
      <span>Enter the code we sent you</span>
      <OtpInput aria-label="Verification code" value={code} onValueChange={setCode} />
      <span>{code.length === 6 ? 'Code complete' : `${code.length} of 6`}</span>
    </Stack>
  );
}
