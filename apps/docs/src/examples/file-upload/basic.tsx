import { FileUpload } from '@tessen-ui/react';

export default function Example() {
  return (
    <FileUpload
      label="Attachments"
      hint="PDF or images, up to 2 MB each"
      accept=".pdf,image/*"
      maxSize={2000000}
      multiple
    />
  );
}
