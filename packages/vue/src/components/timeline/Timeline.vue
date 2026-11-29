<script setup lang="ts">
import { timelineVariants } from '@tessen-ui/core/contracts/timeline';
import { computed } from 'vue';

defineOptions({ name: 'TTimeline' });

const props = withDefaults(defineProps<{ size?: 'md' | 'sm' }>(), { size: undefined });
defineSlots<{ default?(): unknown }>();

const resolved = computed(() => timelineVariants({ size: props.size }));
</script>

<template>
  <ol :class="resolved.class" v-bind="resolved.attrs">
    <slot />
  </ol>
</template>
