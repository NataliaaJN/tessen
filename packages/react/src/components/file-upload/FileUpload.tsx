'use client';

import {
  addFiles,
  fileRejectionLabels,
  fileSizeText,
  fileUploadVariants,
  type FileRejection,
  type FileUploadVariantProps,
} from '@tessen-ui/core/contracts/file-upload';
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../../internal/cx.ts';
import { useControllable } from '../../internal/use-controllable.ts';

export interface RejectedFile {
  file: File;
  reason: FileRejection;
}

export interface FileUploadProps
  extends
    FileUploadVariantProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  label: ReactNode;
  hint?: ReactNode;
  /** The chosen files. */
  value?: File[];
  /** Initial files when `value` is not used. */
  defaultValue?: File[];
  onValueChange?: (files: File[]) => void;
  /** Runs with the files that broke a rule. */
  onReject?: (rejected: RejectedFile[]) => void;
  accept?: string;
  multiple?: boolean;
  /** Largest size of one file, in bytes. */
  maxSize?: number;
  maxFiles?: number;
  name?: string;
  disabled?: boolean;
  removeLabel?: string;
  /** Messages shown for refused files. `{name}` is replaced. */
  rejectionLabels?: Record<FileRejection, string>;
}

/**
 * Picks files with the native input (click or drop) and lists them. It does not send anything:
 * submit the form, or upload the files yourself.
 */
export const FileUpload = forwardRef<HTMLDivElement, FileUploadProps>(function FileUpload(
  {
    label,
    hint = 'Drop files here or click to browse',
    value,
    defaultValue = [],
    onValueChange,
    onReject,
    accept,
    multiple,
    maxSize,
    maxFiles,
    name,
    invalid,
    disabled,
    removeLabel = 'Remove',
    rejectionLabels = fileRejectionLabels,
    className,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [files, setFiles] = useControllable(value, defaultValue, onValueChange);
  const [rejected, setRejected] = useState<RejectedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const resolved = fileUploadVariants({ invalid: invalid || rejected.length > 0 });

  // Keeps the native input in step with the list, so a form submits exactly what is shown.
  useEffect(() => {
    const element = input.current;
    if (!element) return;
    if (typeof DataTransfer === 'undefined') {
      element.value = '';
      return;
    }
    const transfer = new DataTransfer();
    for (const file of files) transfer.items.add(file);
    element.files = transfer.files;
  });

  const add = (incoming: File[]) => {
    if (disabled || incoming.length === 0) return;
    const result = addFiles(files, incoming, { accept, multiple, maxSize, maxFiles });
    setRejected(result.rejected);
    setFiles(result.files);
    if (result.rejected.length > 0) onReject?.(result.rejected);
  };

  return (
    <div {...rest} {...resolved.attrs} ref={ref} className={cx(resolved.class, className)}>
      <div
        className="t-file-upload__zone"
        data-dragging={dragging ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          add(Array.from(event.dataTransfer.files));
        }}
      >
        <span className="t-file-upload__label" id={`${id}-label`}>
          {label}
        </span>
        <span className="t-file-upload__hint" id={`${id}-hint`}>
          {hint}
        </span>
        <input
          ref={input}
          className="t-file-upload__input"
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-labelledby={`${id}-label`}
          aria-describedby={`${id}-hint`}
          aria-invalid={invalid || undefined}
          onChange={(event) => add(Array.from(event.target.files ?? []))}
        />
      </div>
      {files.length > 0 && (
        <ul className="t-file-upload__list">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="t-file-upload__file">
              <span className="t-file-upload__name">{file.name}</span>
              <span className="t-file-upload__size">{fileSizeText(file.size)}</span>
              <button
                type="button"
                className="t-file-upload__remove"
                aria-label={`${removeLabel} ${file.name}`}
                disabled={disabled}
                onClick={() => {
                  setRejected([]);
                  setFiles(files.filter((_, i) => i !== index));
                }}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div role="status">
        {rejected.map((entry, index) => (
          <p key={`${entry.file.name}-${index}`} className="t-file-upload__error">
            {rejectionLabels[entry.reason].replace('{name}', entry.file.name)}
          </p>
        ))}
      </div>
    </div>
  );
});
