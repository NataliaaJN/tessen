<script setup lang="ts">
import { textRepelVariants } from '@tessen-ui/core/contracts/text-repel';
import { hasFinePointer, motionAllowed, repel } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TTextRepel' });

const props = withDefaults(
  defineProps<{
    text: string;
    /** Furthest a letter travels, in px. */
    strength?: number;
  }>(),
  { strength: 18 },
);

const resolved = computed(() => textRepelVariants());
const letters = (root: HTMLElement) => root.querySelectorAll<HTMLElement>('.t-text-repel__letter');

function move(event: PointerEvent) {
  const root = event.currentTarget as HTMLElement;
  if (!hasFinePointer() || !motionAllowed(root)) return;
  const box = root.getBoundingClientRect();
  for (const letter of letters(root)) {
    const dx = box.left + letter.offsetLeft + letter.offsetWidth / 2 - event.clientX;
    const dy = box.top + letter.offsetTop + letter.offsetHeight / 2 - event.clientY;
    const to = repel(dx, dy, 70, props.strength);
    letter.style.translate = `${to.x}px ${to.y}px`;
  }
}
function leave(event: PointerEvent) {
  for (const letter of letters(event.currentTarget as HTMLElement)) letter.style.translate = '';
}
</script>

<template>
  <span :class="resolved.class" v-bind="resolved.attrs" @pointermove="move" @pointerleave="leave">
    <span class="t-text-repel__text">{{ text }}</span>
    <span aria-hidden="true"
      ><span v-for="(letter, index) in [...text]" :key="index" class="t-text-repel__letter">{{
        letter
      }}</span></span
    >
  </span>
</template>
