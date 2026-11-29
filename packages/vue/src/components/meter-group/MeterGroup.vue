<script setup lang="ts">
import {
  meterGroupVariants,
  meterSegments,
  type MeterItem,
} from '@tessen-ui/core/contracts/meter-group';
import { computed } from 'vue';

defineOptions({ name: 'TMeterGroup' });

const props = withDefaults(
  defineProps<{
    items: readonly MeterItem[];
    /** The value of a full bar. */
    max?: number;
    size?: 'md' | 'sm' | 'lg';
  }>(),
  { max: 100, size: undefined },
);

const resolved = computed(() => meterGroupVariants({ size: props.size }));
const segments = computed(() => meterSegments(props.items, props.max));
</script>

<template>
  <div role="group" :class="resolved.class" v-bind="resolved.attrs">
    <div class="t-meter-group__bar" aria-hidden="true">
      <span
        v-for="(segment, index) in segments"
        :key="index"
        class="t-meter-group__segment"
        :data-tone="segment.tone"
        :style="{ inlineSize: `${segment.percent}%` }"
      />
    </div>
    <ul class="t-meter-group__legend">
      <li v-for="(segment, index) in segments" :key="index" class="t-meter-group__item">
        <span class="t-meter-group__swatch" :data-tone="segment.tone" aria-hidden="true" />
        <span class="t-meter-group__label">{{ segment.label }}</span>
        <span class="t-meter-group__value">{{ segment.percent }}%</span>
      </li>
    </ul>
  </div>
</template>
