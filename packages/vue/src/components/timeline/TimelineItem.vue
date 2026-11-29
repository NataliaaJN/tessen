<script setup lang="ts">
import { timelineItemVariants } from '@tessen-ui/core/contracts/timeline';
import { computed } from 'vue';

defineOptions({ name: 'TTimelineItem' });

const props = withDefaults(
  defineProps<{
    title: string;
    /** Date or relative time, as text. */
    time?: string;
    tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
  }>(),
  { time: undefined, tone: undefined },
);
defineSlots<{ default?(): unknown }>();

const resolved = computed(() => timelineItemVariants({ tone: props.tone }));
</script>

<template>
  <li :class="resolved.class" v-bind="resolved.attrs">
    <span class="t-timeline__marker" aria-hidden="true" />
    <div class="t-timeline__content">
      <div class="t-timeline__header">
        <span class="t-timeline__title">{{ title }}</span>
        <span v-if="time" class="t-timeline__time">{{ time }}</span>
      </div>
      <div v-if="$slots.default" class="t-timeline__body"><slot /></div>
    </div>
  </li>
</template>
