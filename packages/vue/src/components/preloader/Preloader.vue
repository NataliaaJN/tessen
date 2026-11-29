<script setup lang="ts">
import { preloaderVariants } from '@tessen-ui/core/contracts/preloader';
import { snap } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TPreloader' });

const props = withDefaults(
  defineProps<{
    /** Percentage loaded; at 100 the curtain lifts. */
    progress: number;
    /** Accessible name of the progress. */
    label?: string;
  }>(),
  { label: 'Loading' },
);
defineSlots<{ default?(): unknown }>();

const percent = computed(() => snap(props.progress, 0, 100, 1));
const done = computed(() => percent.value === 100);
const resolved = computed(() => preloaderVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" :data-done="done ? '' : undefined">
    <div class="t-preloader__content" :inert="!done" :aria-hidden="done ? undefined : 'true'">
      <slot />
    </div>
    <div
      class="t-preloader__curtain"
      role="progressbar"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-label="label"
      :aria-valuenow="percent"
    >
      <span aria-hidden="true">{{ percent }}</span>
      <span class="t-preloader__bar" aria-hidden="true" :style="{ scale: `${percent / 100} 1` }" />
    </div>
  </div>
</template>
