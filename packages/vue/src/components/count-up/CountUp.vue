<script setup lang="ts">
import { countUpVariants } from '@tessen-ui/core/contracts/count-up';
import { countUpValue, formatCount, motionAllowed } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TCountUp' });

const props = withDefaults(
  defineProps<{
    value: number;
    /** Where the first count starts. */
    from?: number;
    /** Milliseconds of a count. */
    duration?: number;
    /** Fraction digits. */
    decimals?: number;
    /** BCP 47 locale of the formatting. Set it when the page is server rendered. */
    locale?: string;
  }>(),
  { from: 0, duration: 900, decimals: 0, locale: undefined },
);

const root = useTemplateRef<HTMLElement>('root');
const shown = ref(props.value);
const format = (value: number) => formatCount(value, props.locale, props.decimals);
const resolved = computed(() => countUpVariants());

let frame = 0;
let observer: IntersectionObserver | undefined;
let started = false;

function run(from: number) {
  cancelAnimationFrame(frame);
  const el = root.value;
  if (!el || !motionAllowed(el)) {
    shown.value = props.value;
    return;
  }
  const to = props.value;
  let start: number | undefined;
  shown.value = from;
  const tick = (now: number) => {
    start ??= now;
    const progress = props.duration > 0 ? (now - start) / props.duration : 1;
    shown.value = countUpValue(from, to, progress);
    if (progress < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}

onMounted(() => {
  const el = root.value;
  if (!el || typeof IntersectionObserver !== 'function' || !motionAllowed(el)) {
    started = true;
    return;
  }
  shown.value = props.from;
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return;
    started = true;
    observer?.disconnect();
    run(props.from);
  });
  observer.observe(el);
});
// A new value counts on from whatever is on screen, so interrupting never jumps.
watch(
  () => props.value,
  () => {
    if (started) run(shown.value);
  },
);
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  observer?.disconnect();
});
</script>

<template>
  <span ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <span class="t-count-up__value">{{ format(value) }}</span>
    <span class="t-count-up__ticker" aria-hidden="true">{{ format(shown) }}</span>
  </span>
</template>
