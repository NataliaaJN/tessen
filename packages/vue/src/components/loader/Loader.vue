<script setup lang="ts">
import { loaderVariants } from '@tessen-ui/core/contracts/loader';
import { computed } from 'vue';

defineOptions({ name: 'TLoader' });

const props = withDefaults(
  defineProps<{
    variant?: 'dots' | 'bars' | 'orbit';
    /** Accessible name of the wait. */
    label?: string;
  }>(),
  { variant: undefined, label: 'Loading' },
);

const resolved = computed(() => loaderVariants({ variant: props.variant }));
</script>

<template>
  <span :class="resolved.class" v-bind="resolved.attrs" role="status" :aria-label="label">
    <span
      v-for="n in 3"
      :key="n"
      class="t-loader__part"
      aria-hidden="true"
      :style="{ '--_i': n - 1 }"
    />
  </span>
</template>
