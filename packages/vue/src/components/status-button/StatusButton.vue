<script setup lang="ts">
import { statusButtonVariants } from '@tessen-ui/core/contracts/status-button';
import { computed } from 'vue';

defineOptions({ name: 'TStatusButton' });

const props = withDefaults(
  defineProps<{
    status?: 'idle' | 'loading' | 'success' | 'error';
    loadingLabel?: string;
    successLabel?: string;
    errorLabel?: string;
  }>(),
  { status: 'idle', loadingLabel: 'Loading', successLabel: 'Done', errorLabel: 'Try again' },
);
defineSlots<{ default?(): unknown }>();

const resolved = computed(() => statusButtonVariants({ status: props.status }));
const layers = computed(() => [
  { id: 'loading', label: props.loadingLabel },
  { id: 'success', label: props.successLabel },
  { id: 'error', label: props.errorLabel },
]);
</script>

<template>
  <button
    type="button"
    :class="resolved.class"
    v-bind="resolved.attrs"
    :aria-busy="status === 'loading' ? 'true' : undefined"
    aria-live="polite"
  >
    <span
      class="t-status-button__layer"
      :data-active="status === 'idle' ? '' : undefined"
      :aria-hidden="status === 'idle' ? undefined : 'true'"
    >
      <slot />
    </span>
    <span
      v-for="layer in layers"
      :key="layer.id"
      class="t-status-button__layer"
      :data-active="status === layer.id ? '' : undefined"
      :aria-hidden="status === layer.id ? undefined : 'true'"
    >
      <span v-if="layer.id === 'loading'" class="t-status-button__spinner" aria-hidden="true" />
      {{ layer.label }}
    </span>
  </button>
</template>
