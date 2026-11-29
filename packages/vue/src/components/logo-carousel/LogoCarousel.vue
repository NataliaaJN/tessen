<script setup lang="ts">
import { logoCarouselVariants } from '@tessen-ui/core/contracts/logo-carousel';
import { every, motionAllowed, wrapIndex, type MotionItem } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TLogoCarousel' });

const props = withDefaults(
  defineProps<{
    items: MotionItem[];
    columns?: number;
    /** Milliseconds between turns. */
    interval?: number;
    paused?: boolean;
  }>(),
  { columns: 3, interval: 2200 },
);

const root = useTemplateRef<HTMLElement>('root');
const turn = ref(0);
const held = ref(false);
const mounted = ref(false);
const resolved = computed(() => logoCarouselVariants());
const lists = computed(() =>
  Array.from({ length: props.columns }, (_, column) =>
    props.items.filter((_item, index) => index % props.columns === column),
  ),
);

let stop: (() => void) | undefined;
function run() {
  stop?.();
  stop = undefined;
  if (props.paused || held.value || !root.value || !motionAllowed(root.value)) return;
  stop = every(props.interval, () => turn.value++);
}
onMounted(() => {
  mounted.value = true;
  run();
});
watch(
  () => [props.paused, props.interval, held.value],
  () => {
    if (mounted.value) run();
  },
);
onBeforeUnmount(() => stop?.());

function stateOf(index: number, count: number) {
  const active = wrapIndex(0, turn.value, count);
  if (index === active) return 'active';
  return index === wrapIndex(active, -1, count) ? 'past' : 'next';
}
</script>

<template>
  <div
    ref="root"
    :class="resolved.class"
    v-bind="resolved.attrs"
    :style="{ '--_columns': columns }"
    @pointerenter="held = true"
    @pointerleave="held = false"
  >
    <span class="t-logo-carousel__text">{{ items.map((item) => item.label).join(', ') }}</span>
    <span
      v-for="(list, column) in lists"
      :key="column"
      class="t-logo-carousel__column"
      aria-hidden="true"
      :style="{ '--_column': column }"
    >
      <span
        v-for="(item, index) in list"
        :key="item.value"
        class="t-logo-carousel__item"
        :data-state="stateOf(index, list.length)"
        >{{ item.icon }} {{ item.label }}</span
      >
    </span>
  </div>
</template>
