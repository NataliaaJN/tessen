<script setup lang="ts">
import { clampSize, splitterKey, splitterVariants } from '@tessen-ui/core/contracts/splitter';
import { computed, useId, useTemplateRef } from 'vue';

defineOptions({ name: 'TSplitter' });

const props = withDefaults(
  defineProps<{
    /** Initial size of the first pane (percent) when `v-model:size` is not used. */
    defaultSize?: number;
    min?: number;
    max?: number;
    /** Percent moved by each arrow key press. */
    step?: number;
    handleLabel?: string;
    orientation?: 'horizontal' | 'vertical';
  }>(),
  {
    defaultSize: 50,
    min: 10,
    max: 90,
    step: 5,
    handleLabel: 'Resize panels',
    orientation: 'horizontal',
  },
);
/** Size of the first pane, in percent. */
const model = defineModel<number>('size');
defineSlots<{ start?(): unknown; end?(): unknown }>();

const uid = useId();
const root = useTemplateRef<HTMLElement>('root');
const vertical = computed(() => props.orientation === 'vertical');
const value = computed(() => clampSize(model.value ?? props.defaultSize, props.min, props.max));
const resolved = computed(() => splitterVariants({ orientation: props.orientation }));
const set = (next: number) => {
  if (next !== value.value) model.value = next;
};
const rtl = () => !vertical.value && !!root.value?.closest('[dir="rtl"]');

function onPointerdown(event: PointerEvent) {
  event.preventDefault();
  const handle = event.currentTarget as HTMLElement;
  handle.focus();
  handle.setPointerCapture?.(event.pointerId);
}
function onPointermove(event: PointerEvent) {
  const handle = event.currentTarget as HTMLElement;
  if (!handle.hasPointerCapture?.(event.pointerId) || !root.value) return;
  const box = root.value.getBoundingClientRect();
  let ratio = vertical.value
    ? (event.clientY - box.top) / box.height
    : (event.clientX - box.left) / box.width;
  if (rtl()) ratio = 1 - ratio;
  if (Number.isFinite(ratio)) set(clampSize(ratio * 100, props.min, props.max));
}
function onKeydown(event: KeyboardEvent) {
  let key = event.key;
  if (rtl()) {
    if (key === 'ArrowLeft') key = 'ArrowRight';
    else if (key === 'ArrowRight') key = 'ArrowLeft';
  }
  const next = splitterKey(key, value.value, props, vertical.value);
  if (next === undefined) return;
  event.preventDefault();
  set(next);
}
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <div :id="`${uid}-start`" class="t-splitter__pane" :style="{ flexBasis: `${value}%` }">
      <slot name="start" />
    </div>
    <div
      class="t-splitter__handle"
      role="separator"
      tabindex="0"
      :aria-label="handleLabel"
      :aria-controls="`${uid}-start`"
      :aria-orientation="vertical ? 'horizontal' : 'vertical'"
      :aria-valuenow="value"
      :aria-valuemin="min"
      :aria-valuemax="max"
      @pointerdown="onPointerdown"
      @pointermove="onPointermove"
      @keydown="onKeydown"
    />
    <div class="t-splitter__pane"><slot name="end" /></div>
  </div>
</template>
