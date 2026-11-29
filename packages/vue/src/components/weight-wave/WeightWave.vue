<script setup lang="ts">
import { weightWaveVariants } from '@tessen-ui/core/contracts/weight-wave';
import { hasFinePointer, motionAllowed, proximity } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TWeightWave' });

defineProps<{ text: string }>();

const resolved = computed(() => weightWaveVariants());
const letters = (root: HTMLElement) => root.querySelectorAll<HTMLElement>('.t-weight-wave__letter');

function move(event: PointerEvent) {
  const root = event.currentTarget as HTMLElement;
  if (!hasFinePointer() || !motionAllowed(root)) return;
  for (const letter of letters(root)) {
    const box = letter.getBoundingClientRect();
    const near = proximity(Math.abs(box.left + box.width / 2 - event.clientX), 80);
    letter.style.fontWeight = String(Math.round(300 + 500 * near));
  }
}
function leave(event: PointerEvent) {
  for (const letter of letters(event.currentTarget as HTMLElement)) letter.style.fontWeight = '';
}
</script>

<template>
  <span :class="resolved.class" v-bind="resolved.attrs" @pointermove="move" @pointerleave="leave">
    <span class="t-weight-wave__text">{{ text }}</span>
    <span aria-hidden="true"
      ><span v-for="(letter, index) in [...text]" :key="index" class="t-weight-wave__letter">{{
        letter
      }}</span></span
    >
  </span>
</template>
