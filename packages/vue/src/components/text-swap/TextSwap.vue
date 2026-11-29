<script setup lang="ts">
import { textSwapVariants } from '@tessen-ui/core/contracts/text-swap';
import { every, motionAllowed } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TTextSwap' });

const props = withDefaults(
  defineProps<{
    /** The words shown one at a time. */
    words: string[];
    /** Milliseconds each word stays. */
    interval?: number;
    /** Stops on the current word. */
    paused?: boolean;
  }>(),
  { interval: 2400 },
);

const root = useTemplateRef<HTMLElement>('root');
const active = ref(0);
const held = ref(false);
const mounted = ref(false);
const resolved = computed(() => textSwapVariants());

let stop: (() => void) | undefined;
function run() {
  stop?.();
  stop = undefined;
  const el = root.value;
  if (props.paused || held.value || props.words.length < 2 || !el || !motionAllowed(el)) return;
  stop = every(props.interval, () => (active.value = (active.value + 1) % props.words.length));
}
onMounted(() => {
  mounted.value = true;
  run();
});
watch(
  () => [props.paused, props.interval, props.words.length, held.value],
  () => {
    if (mounted.value) run();
  },
);
onBeforeUnmount(() => stop?.());

const stateOf = (index: number) => {
  if (index === active.value % props.words.length) return 'active';
  const previous = (active.value - 1 + props.words.length) % props.words.length;
  return index === previous ? 'past' : 'next';
};
</script>

<template>
  <span
    ref="root"
    :class="resolved.class"
    v-bind="resolved.attrs"
    @pointerenter="held = true"
    @pointerleave="held = false"
  >
    <span class="t-text-swap__text">{{ words.join(', ') }}</span>
    <span
      v-for="(word, index) in words"
      :key="index"
      class="t-text-swap__word"
      aria-hidden="true"
      :data-state="stateOf(index)"
      >{{ word }}</span
    >
  </span>
</template>
