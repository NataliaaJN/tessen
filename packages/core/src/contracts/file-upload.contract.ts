import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const fileUploadVariants = defineVariants({
  base: 't-file-upload',
  variants: { invalid: 'boolean' },
  defaults: { invalid: false },
});

export type FileUploadVariantProps = NonNullable<Parameters<typeof fileUploadVariants>[0]>;

/** The parts of a `File` the rules look at. */
export interface FileLike {
  name: string;
  size: number;
  type: string;
}

export type FileRejection = 'type' | 'size' | 'count';

/** Whether a file matches an `accept` list (`.pdf`, `image/*`, `text/plain`). */
export function matchesAccept(file: FileLike, accept: string | undefined): boolean {
  const rules = (accept ?? '')
    .split(',')
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;
  const type = file.type.toLowerCase();
  return rules.some((rule) => {
    if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule);
    return rule.endsWith('/*') ? type.startsWith(rule.slice(0, -1)) : type === rule;
  });
}

/** Default message of a refused file. `{name}` is replaced with the file name. */
export const fileRejectionLabels: Record<FileRejection, string> = {
  type: '{name}: this file type is not accepted',
  size: '{name}: the file is too large',
  count: '{name}: too many files',
};

/** "820 B", "1.5 kB", "3 MB" */
export function fileSizeText(bytes: number): string {
  const units = ['B', 'kB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000;
    unit++;
  }
  return `${Math.round(value * 10) / 10} ${units[unit]}`;
}

/**
 * Splits incoming files into the new list and the refused ones. Without `multiple` a new file
 * replaces the current one. The browser's `accept` is only a hint, so it is checked here too.
 */
export function addFiles<F extends FileLike>(
  current: readonly F[],
  incoming: readonly F[],
  rules: {
    accept?: string | undefined;
    multiple?: boolean | undefined;
    maxSize?: number | undefined;
    maxFiles?: number | undefined;
  },
): { files: F[]; rejected: { file: F; reason: FileRejection }[] } {
  const files = rules.multiple ? [...current] : [];
  const limit = rules.multiple ? (rules.maxFiles ?? Infinity) : 1;
  const rejected: { file: F; reason: FileRejection }[] = [];
  for (const file of incoming) {
    if (!matchesAccept(file, rules.accept)) rejected.push({ file, reason: 'type' });
    else if (rules.maxSize !== undefined && file.size > rules.maxSize)
      rejected.push({ file, reason: 'size' });
    else if (files.length >= limit) rejected.push({ file, reason: 'count' });
    else files.push(file);
  }
  // A single-file field keeps what it had when nothing new was usable.
  return { files: !rules.multiple && files.length === 0 ? [...current] : files, rejected };
}

const props = { label: 'Attachments' };
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a labelled file input inside a drop area, with no files',
    props: { extra: props },
    expect: {
      classes: ['t-file-upload'],
      parts: { '.t-file-upload__list': false },
      within: {
        '.t-file-upload__input': { attrs: { type: 'file' } },
        '.t-file-upload__label': { text: 'Attachments' },
        '.t-file-upload__hint': { text: 'Drop files here or click to browse' },
      },
    },
  },
  {
    id: 'native-attributes',
    describe: 'accept and multiple reach the native input',
    props: { extra: { ...props, accept: 'image/*', multiple: true } },
    expect: {
      within: { '.t-file-upload__input': { attrs: { accept: 'image/*', multiple: '' } } },
    },
  },
  {
    id: 'disabled',
    describe: 'disabled disables the input',
    props: { extra: { ...props, disabled: true } },
    expect: { within: { '.t-file-upload__input': { attrs: { disabled: '' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { extra: props, class: 'custom' },
    expect: { classes: ['t-file-upload', 'custom'] },
  },
];

export const fileUploadContract = defineContract({
  name: 'FileUpload',
  names: { vue: 'TFileUpload', react: 'FileUpload' },
  category: 'forms',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/WAI/tutorials/forms/labels/',
  anatomy: ['root', 'label', 'zone', 'input', 'hint', 'list', 'file', 'remove', 'error'],
  props: [
    { name: 'label', type: 'string', required: true },
    { name: 'hint', type: 'string', default: 'Drop files here or click to browse' },
    { name: 'accept', type: 'string' },
    { name: 'maxSize', type: 'string' },
    { name: 'maxFiles', type: 'string' },
    { name: 'name', type: 'string' },
    { name: 'removeLabel', type: 'string', default: 'Remove' },
    { name: 'multiple', type: 'boolean', default: false },
    { name: 'invalid', type: 'boolean', default: false },
    { name: 'disabled', type: 'boolean', default: false },
  ],
  cases,
});
