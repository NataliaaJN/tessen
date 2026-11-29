<script setup lang="ts">
import { progressRingVariants } from '@tessen-ui/core/contracts/progress-ring';
import { snap } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';
import { useReveal } from '../../internal/use-reveal.js';

defineOptions({ name: 'TProgressRing' });

const props = defineProps<{
  /** Percentage, from 0 to 100. */
  value: number;
  /** Accessible name. */
  label: string;
}>();

const root = useTemplateRef<HTMLElement>('root');
const state = useReveal(root, () => false);
const percent = computed(() => snap(props.value, 0, 100, 1));
const resolved = computed(() => progressRingVariants());
</script>

<template>
  <div
    ref="root"
    :class="resolved.class"
    v-bind="resolved.attrs"
    role="progressbar"
    :aria-label="label"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="percent"
  >
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle class="t-progress-ring__track" cx="50" cy="50" r="44" />
      <circle
        class="t-progress-ring__fill"
        cx="50"
        cy="50"
        r="44"
        pathLength="100"
        :style="{ strokeDashoffset: state === 'hidden' ? 100 : 100 - percent }"
      />
    </svg>
    <span aria-hidden="true">{{ percent }}%</span>
  </div>
</template>
