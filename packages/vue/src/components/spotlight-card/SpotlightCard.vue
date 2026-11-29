<script setup lang="ts">
import { spotlightCardVariants } from '@tessen-ui/core/contracts/spotlight-card';
import { hasFinePointer, motionAllowed, pointerOffset, TILT_DEGREES } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';

defineOptions({ name: 'TSpotlightCard' });

const props = defineProps<{
  /** Turns the card a few degrees toward the pointer. */
  tilt?: boolean;
}>();
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLElement>('root');
const light = useTemplateRef<HTMLElement>('light');
const resolved = computed(() => spotlightCardVariants({ tilt: props.tilt }));

// Written straight to the elements: a reactive value would re-render on every pointer move.
function move(event: PointerEvent) {
  const el = root.value;
  if (!el || !light.value || !hasFinePointer()) return;
  const { x, y, dx, dy } = pointerOffset(el.getBoundingClientRect(), event.clientX, event.clientY);
  light.value.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  if (props.tilt && motionAllowed(el))
    el.style.transform = `perspective(60rem) rotateX(${-dy * TILT_DEGREES}deg) rotateY(${dx * TILT_DEGREES}deg)`;
}
function leave() {
  if (root.value) root.value.style.transform = '';
}
</script>

<template>
  <div
    ref="root"
    :class="resolved.class"
    v-bind="resolved.attrs"
    @pointermove="move"
    @pointerleave="leave"
  >
    <span ref="light" class="t-spotlight-card__light" aria-hidden="true" />
    <slot />
  </div>
</template>
