<script setup lang="ts">
import {
  addFiles,
  fileRejectionLabels,
  fileSizeText,
  fileUploadVariants,
  type FileRejection,
} from '@tessen-ui/core/contracts/file-upload';
import { computed, onMounted, ref, shallowRef, useId, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TFileUpload' });

const props = withDefaults(
  defineProps<{
    label: string;
    hint?: string;
    /** Initial files when `v-model` is not used. */
    defaultValue?: File[];
    accept?: string;
    multiple?: boolean;
    /** Largest size of one file, in bytes. */
    maxSize?: number;
    maxFiles?: number;
    name?: string;
    invalid?: boolean;
    disabled?: boolean;
    removeLabel?: string;
    /** Messages shown for refused files. `{name}` is replaced. */
    rejectionLabels?: Record<FileRejection, string>;
  }>(),
  {
    hint: 'Drop files here or click to browse',
    defaultValue: () => [],
    accept: undefined,
    maxSize: undefined,
    maxFiles: undefined,
    name: undefined,
    removeLabel: 'Remove',
    rejectionLabels: () => fileRejectionLabels,
  },
);
/** The chosen files. */
const model = defineModel<File[]>();
/** `reject` runs with the files that broke a rule. */
const emit = defineEmits<{ reject: [rejected: { file: File; reason: FileRejection }[]] }>();

const uid = useId();
const input = useTemplateRef<HTMLInputElement>('input');
const files = computed(() => model.value ?? props.defaultValue);
const rejected = shallowRef<{ file: File; reason: FileRejection }[]>([]);
const dragging = ref(false);
const resolved = computed(() =>
  fileUploadVariants({ invalid: props.invalid || rejected.value.length > 0 }),
);

// Keeps the native input in step with the list, so a form submits exactly what is shown.
function sync() {
  const element = input.value;
  if (!element) return;
  if (typeof DataTransfer === 'undefined') {
    element.value = '';
    return;
  }
  const transfer = new DataTransfer();
  for (const file of files.value) transfer.items.add(file);
  element.files = transfer.files;
}
watch(files, sync, { flush: 'post' });
onMounted(sync);

function add(incoming: File[]) {
  if (props.disabled || incoming.length === 0) return;
  const result = addFiles(files.value, incoming, props);
  rejected.value = result.rejected;
  model.value = result.files;
  if (result.rejected.length > 0) emit('reject', result.rejected);
}
function onChange(event: Event) {
  add(Array.from((event.target as HTMLInputElement).files ?? []));
}
function onDragover() {
  if (!props.disabled) dragging.value = true;
}
function onDrop(event: DragEvent) {
  dragging.value = false;
  add(Array.from(event.dataTransfer?.files ?? []));
}
function remove(index: number) {
  rejected.value = [];
  model.value = files.value.filter((_, i) => i !== index);
}
// Picks files; it does not send anything. Submit the form, or upload the files yourself.
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <div
      class="t-file-upload__zone"
      :data-dragging="dragging ? '' : undefined"
      :data-disabled="disabled ? '' : undefined"
      @dragover.prevent="onDragover"
      @dragleave="dragging = false"
      @drop.prevent="onDrop"
    >
      <span :id="`${uid}-label`" class="t-file-upload__label">{{ label }}</span>
      <span :id="`${uid}-hint`" class="t-file-upload__hint">{{ hint }}</span>
      <input
        ref="input"
        class="t-file-upload__input"
        type="file"
        :name="name"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        :aria-labelledby="`${uid}-label`"
        :aria-describedby="`${uid}-hint`"
        :aria-invalid="invalid || undefined"
        @change="onChange"
      />
    </div>
    <ul v-if="files.length > 0" class="t-file-upload__list">
      <li v-for="(file, index) in files" :key="`${file.name}-${index}`" class="t-file-upload__file">
        <span class="t-file-upload__name">{{ file.name }}</span>
        <span class="t-file-upload__size">{{ fileSizeText(file.size) }}</span>
        <button
          type="button"
          class="t-file-upload__remove"
          :aria-label="`${removeLabel} ${file.name}`"
          :disabled="disabled"
          @click="remove(index)"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </li>
    </ul>
    <div role="status">
      <p
        v-for="(entry, index) in rejected"
        :key="`${entry.file.name}-${index}`"
        class="t-file-upload__error"
      >
        {{ rejectionLabels[entry.reason].replace('{name}', entry.file.name) }}
      </p>
    </div>
  </div>
</template>
