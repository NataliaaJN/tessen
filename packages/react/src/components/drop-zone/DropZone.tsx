'use client';

import { dropZoneVariants } from '@tessen-ui/core/contracts/drop-zone';
import { forwardRef, useState, type LabelHTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';

export interface DropZoneProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Passed to the file input. */
  accept?: string;
  multiple?: boolean;
  onFiles?: (files: File[]) => void;
}

export const DropZone = forwardRef<HTMLLabelElement, DropZoneProps>(function DropZone(
  { accept, multiple, onFiles, className, children, ...rest },
  ref,
) {
  const [over, setOver] = useState(false);
  const [names, setNames] = useState('');
  const resolved = dropZoneVariants();
  const take = (list: FileList | null | undefined) => {
    const files = [...(list ?? [])];
    if (files.length === 0) return;
    setNames(files.map((file) => file.name).join(', '));
    onFiles?.(files);
  };
  return (
    <label
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
      data-over={over ? '' : undefined}
      onDragEnter={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        take(event.dataTransfer?.files);
      }}
    >
      <span>{children}</span>
      <span className="t-drop-zone__files" aria-live="polite">
        {names}
      </span>
      <input
        className="t-drop-zone__input"
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={(event) => take(event.target.files)}
      />
    </label>
  );
});
