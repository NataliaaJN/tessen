<script setup lang="ts">
import { tagVariants } from '@tessen-ui/core/contracts/tag';
import { computed } from 'vue';

defineOptions({ name: 'TTag' });

const props = withDefaults(
  defineProps<{
    tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
    size?: 'md' | 'sm';
    /** Shows a button that emits `remove`; the parent decides what disappears. */
    removable?: boolean;
    /** Accessible name of that button. Say what it removes. */
    removeLabel?: string;
  }>(),
  { tone: undefined, size: undefined, removeLabel: 'Remove' },
);
const emit = defineEmits<{ remove: [] }>();
defineSlots<{ default?(): unknown }>();

const resolved = computed(() => tagVariants({ tone: props.tone, size: props.size }));
</script>

<template>
  <span :class="resolved.class" v-bind="resolved.attrs">
    <span class="t-tag__label"><slot /></span>
    <button
      v-if="removable"
      type="button"
      class="t-tag__remove"
      :aria-label="removeLabel"
      @click="emit('remove')"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M4 4l8 8M12 4l-8 8" />
      </svg>
    </button>
  </span>
</template>
