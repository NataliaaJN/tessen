<script setup lang="ts">
import { magnifierVariants } from '@tessen-ui/core/contracts/magnifier';
import { computed, ref } from 'vue';

defineOptions({ name: 'TMagnifier' });

withDefaults(
  defineProps<{
    /** Accessible name: say that the lens moves with the pointer or the arrow keys. */
    label?: string;
    /** How much the lens enlarges. */
    zoom?: number;
  }>(),
  { label: 'Magnifier. Move it with the pointer or the arrow keys', zoom: 1.8 },
);

const STEPS: Record<string, [number, number]> = {
  ArrowLeft: [-5, 0],
  ArrowRight: [5, 0],
  ArrowUp: [0, -5],
  ArrowDown: [0, 5],
};
const clamp = (value: number) => Math.min(Math.max(value, 0), 100);

// Percentages of the box, so the lens keeps its place when the box resizes.
const x = ref(50);
const y = ref(50);
const resolved = computed(() => magnifierVariants());

function move(event: PointerEvent) {
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
  x.value = clamp(((event.clientX - box.left) / (box.width || 1)) * 100);
  y.value = clamp(((event.clientY - box.top) / (box.height || 1)) * 100);
}

function key(event: KeyboardEvent) {
  const step = STEPS[event.key];
  if (!step) return;
  event.preventDefault();
  x.value = clamp(x.value + step[0]);
  y.value = clamp(y.value + step[1]);
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    role="group"
    :aria-label="label"
    tabindex="0"
    :style="{ '--_x': x / 100, '--_y': y / 100, '--_zoom': zoom }"
    @pointermove="move"
    @keydown="key"
  >
    <div class="t-magnifier__base"><slot /></div>
    <div class="t-magnifier__lens" aria-hidden="true" inert>
      <div class="t-magnifier__zoom"><slot /></div>
    </div>
  </div>
</template>
