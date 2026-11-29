<script setup lang="ts">
import { typewriterVariants } from '@tessen-ui/core/contracts/typewriter';
import { motionAllowed, tween } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue';
import { useReveal } from '../../internal/use-reveal.js';

defineOptions({ name: 'TTypewriter' });

const props = withDefaults(
  defineProps<{
    text: string;
    /** Milliseconds per character. */
    speed?: number;
  }>(),
  { speed: 45 },
);

const root = useTemplateRef<HTMLElement>('root');
const state = useReveal(root, () => false);
const length = ref<number>();
const typed = computed(() =>
  length.value === undefined ? props.text : props.text.slice(0, length.value),
);
const resolved = computed(() => typewriterVariants());

let cancel: (() => void) | undefined;
watch([state, () => props.text], () => {
  cancel?.();
  const el = root.value;
  if (state.value === undefined || !el || !motionAllowed(el)) {
    length.value = undefined;
    return;
  }
  length.value = 0;
  if (state.value !== 'shown') return;
  cancel = tween(props.text.length * props.speed, (progress) => {
    length.value = Math.round(progress * props.text.length);
  });
});
onBeforeUnmount(() => cancel?.());
</script>

<template>
  <span ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <span class="t-typewriter__text">{{ text }}</span>
    <span class="t-typewriter__ghost" aria-hidden="true">{{ text }}</span>
    <span class="t-typewriter__typed" aria-hidden="true">{{ typed }}</span>
  </span>
</template>
