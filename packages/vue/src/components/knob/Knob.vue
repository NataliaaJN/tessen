<script setup lang="ts">
import { knobVariants } from '@tessen-ui/core/contracts/knob';
import { knobAngle, sliderKey, snap } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TKnob' });

const props = withDefaults(
  defineProps<{
    /** Accessible name. */
    label: string;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
  }>(),
  { defaultValue: 50, min: 0, max: 100, step: 5 },
);
const model = defineModel<number>();

const value = computed(() =>
  snap(model.value ?? props.defaultValue, props.min, props.max, props.step),
);
const resolved = computed(() => knobVariants());

function keydown(event: KeyboardEvent) {
  const next = sliderKey(event.key, value.value, props.min, props.max, props.step);
  if (next === undefined) return;
  event.preventDefault();
  model.value = next;
}
let origin: { y: number; value: number } | undefined;
function down(event: PointerEvent) {
  origin = { y: event.clientY, value: value.value };
  (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
}
function move(event: PointerEvent) {
  if (!origin) return;
  // 150 px of vertical travel sweep the whole range.
  const delta = ((origin.y - event.clientY) / 150) * (props.max - props.min);
  const next = snap(origin.value + delta, props.min, props.max, props.step);
  if (next !== value.value) model.value = next;
}
const up = () => (origin = undefined);
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    role="slider"
    tabindex="0"
    :aria-label="label"
    :aria-valuemin="min"
    :aria-valuemax="max"
    :aria-valuenow="value"
    @keydown="keydown"
    @pointerdown="down"
    @pointermove="move"
    @pointerup="up"
    @pointercancel="up"
  >
    <span
      class="t-knob__needle"
      aria-hidden="true"
      :style="{ rotate: `${knobAngle(value, min, max)}deg` }"
    />
    <span aria-hidden="true">{{ value }}</span>
  </div>
</template>
