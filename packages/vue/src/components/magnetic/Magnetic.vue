<script setup lang="ts">
import { magneticVariants } from '@tessen-ui/core/contracts/magnetic';
import { hasFinePointer, motionAllowed, pointerOffset } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';

defineOptions({ name: 'TMagnetic' });

const props = withDefaults(
  defineProps<{
    /** Furthest the content travels, in px. */
    strength?: number;
  }>(),
  { strength: 10 },
);
defineSlots<{ default?(): unknown }>();

const content = useTemplateRef<HTMLElement>('content');
const resolved = computed(() => magneticVariants());

function move(event: PointerEvent) {
  const el = event.currentTarget as HTMLElement;
  if (!content.value || !hasFinePointer() || !motionAllowed(el)) return;
  const { dx, dy } = pointerOffset(el.getBoundingClientRect(), event.clientX, event.clientY);
  content.value.style.translate = `${dx * props.strength}px ${dy * props.strength}px`;
}
function leave() {
  if (content.value) content.value.style.translate = '';
}
</script>

<template>
  <span :class="resolved.class" v-bind="resolved.attrs" @pointermove="move" @pointerleave="leave">
    <span ref="content" class="t-magnetic__content"><slot /></span>
  </span>
</template>
