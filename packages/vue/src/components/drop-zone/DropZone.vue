<script setup lang="ts">
import { dropZoneVariants } from '@tessen-ui/core/contracts/drop-zone';
import { computed, ref } from 'vue';

defineOptions({ name: 'TDropZone' });

defineProps<{
  /** Passed to the file input. */
  accept?: string;
  multiple?: boolean;
}>();
const emit = defineEmits<{ files: [files: File[]] }>();
defineSlots<{ default?(): unknown }>();

const over = ref(false);
const names = ref('');
const resolved = computed(() => dropZoneVariants());

function take(list: FileList | null | undefined) {
  const files = [...(list ?? [])];
  if (files.length === 0) return;
  names.value = files.map((file) => file.name).join(', ');
  emit('files', files);
}
function leave(event: DragEvent) {
  const zone = event.currentTarget as HTMLElement;
  if (!zone.contains(event.relatedTarget as Node | null)) over.value = false;
}
function drop(event: DragEvent) {
  over.value = false;
  take(event.dataTransfer?.files);
}
</script>

<template>
  <label
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-over="over ? '' : undefined"
    @dragenter.prevent="over = true"
    @dragover.prevent="over = true"
    @dragleave="leave"
    @drop.prevent="drop"
  >
    <span><slot /></span>
    <span class="t-drop-zone__files" aria-live="polite">{{ names }}</span>
    <input
      class="t-drop-zone__input"
      type="file"
      :accept="accept"
      :multiple="multiple"
      @change="take(($event.target as HTMLInputElement).files)"
    />
  </label>
</template>
