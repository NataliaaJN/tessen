<script setup lang="ts">
import { scrollFadeVariants } from '@tessen-ui/core/contracts/scroll-fade';
import { scrollEdges } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, onMounted, onUpdated, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TScrollFade' });

withDefaults(
  defineProps<{
    /** Accessible name of the scrolling region. */
    label?: string;
  }>(),
  { label: 'Scrollable content' },
);
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLElement>('root');
const edges = ref({ start: false, end: false });
const resolved = computed(() => scrollFadeVariants());

function measure() {
  if (!root.value) return;
  const next = scrollEdges(root.value);
  if (next.start !== edges.value.start || next.end !== edges.value.end) edges.value = next;
}
let observer: ResizeObserver | undefined;
onMounted(() => {
  measure();
  if (typeof ResizeObserver !== 'function' || !root.value) return;
  observer = new ResizeObserver(measure);
  observer.observe(root.value);
});
onUpdated(measure);
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div
    ref="root"
    :class="resolved.class"
    v-bind="resolved.attrs"
    role="region"
    tabindex="0"
    :aria-label="label"
    :data-fade-start="edges.start ? '' : undefined"
    :data-fade-end="edges.end ? '' : undefined"
    @scroll="measure"
  >
    <slot />
  </div>
</template>
