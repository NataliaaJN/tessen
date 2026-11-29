<script setup lang="ts">
import { marqueeVariants } from '@tessen-ui/core/contracts/marquee';
import { computed, ref } from 'vue';

defineOptions({ name: 'TMarquee' });

const props = withDefaults(
  defineProps<{
    direction?: 'start' | 'end';
    /** Seconds of one full loop. */
    duration?: number;
    pauseLabel?: string;
    playLabel?: string;
  }>(),
  { direction: undefined, duration: 20, pauseLabel: 'Pause', playLabel: 'Play' },
);
defineSlots<{ default?(): unknown }>();

const paused = ref(false);
const resolved = computed(() => marqueeVariants({ direction: props.direction }));
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-paused="paused ? '' : undefined"
    :style="{ '--_time': `${duration}s` }"
  >
    <div class="t-marquee__viewport">
      <div class="t-marquee__track">
        <div class="t-marquee__group"><slot /></div>
        <div class="t-marquee__group" aria-hidden="true" inert><slot /></div>
      </div>
    </div>
    <button type="button" class="t-marquee__toggle" @click="paused = !paused">
      {{ paused ? playLabel : pauseLabel }}
    </button>
  </div>
</template>
