<script setup lang="ts">
import { pointerTrailVariants } from '@tessen-ui/core/contracts/pointer-trail';
import {
  hasFinePointer,
  motionAllowed,
  pointerOffset,
  type MotionItem,
} from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';

defineOptions({ name: 'TPointerTrail' });

const props = withDefaults(
  defineProps<{
    /** Marks left in turn; their `icon` (or first letter) is drawn. */
    items: MotionItem[];
    /** Pixels between two marks. */
    spacing?: number;
  }>(),
  { spacing: 44 },
);
defineSlots<{ default?(): unknown }>();

const layer = useTemplateRef<HTMLElement>('layer');
const resolved = computed(() => pointerTrailVariants());
let last: { x: number; y: number } | undefined;
let next = 0;

// Marks are short lived and many: they are written to the DOM directly, outside rendering.
function move(event: PointerEvent) {
  const root = event.currentTarget as HTMLElement;
  const host = layer.value;
  if (!host || props.items.length === 0 || !hasFinePointer() || !motionAllowed(root)) return;
  const { x, y } = pointerOffset(root.getBoundingClientRect(), event.clientX, event.clientY);
  if (last && Math.hypot(x - last.x, y - last.y) < props.spacing) return;
  last = { x, y };
  const item = props.items[next++ % props.items.length]!;
  const mark = host.ownerDocument.createElement('span');
  mark.className = 't-pointer-trail__mark';
  mark.textContent = item.icon ?? item.label.charAt(0);
  mark.style.left = `${x}px`;
  mark.style.top = `${y}px`;
  host.append(mark);
  if (typeof mark.animate !== 'function') return mark.remove();
  mark.animate(
    [
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, offset: 0.2 },
      { opacity: 0, scale: 0.9, translate: '0 1rem' },
    ],
    { duration: 800, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
  ).onfinish = () => mark.remove();
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" @pointermove="move">
    <slot />
    <span ref="layer" class="t-pointer-trail__layer" aria-hidden="true" />
  </div>
</template>
