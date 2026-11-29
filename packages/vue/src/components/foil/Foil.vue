<script setup lang="ts">
import { foilVariants } from '@tessen-ui/core/contracts/foil';
import { hasFinePointer, motionAllowed, pointerOffset } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';

defineOptions({ name: 'TFoil' });

defineSlots<{ default?(): unknown }>();

const shine = useTemplateRef<HTMLElement>('shine');
const resolved = computed(() => foilVariants());

function move(event: PointerEvent) {
  const el = event.currentTarget as HTMLElement;
  if (!shine.value || !hasFinePointer() || !motionAllowed(el)) return;
  const { dx, dy } = pointerOffset(el.getBoundingClientRect(), event.clientX, event.clientY);
  shine.value.style.translate = `${dx * 18}% ${dy * 18}%`;
}
function leave() {
  if (shine.value) shine.value.style.translate = '';
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" @pointermove="move" @pointerleave="leave">
    <span ref="shine" class="t-foil__shine" aria-hidden="true" />
    <slot />
  </div>
</template>
