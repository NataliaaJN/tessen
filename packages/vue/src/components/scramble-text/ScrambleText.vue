<script setup lang="ts">
import { scrambleTextVariants } from '@tessen-ui/core/contracts/scramble-text';
import { hasFinePointer, motionAllowed, scrambleFrame, tween } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue';
import { useReveal } from '../../internal/use-reveal.js';

defineOptions({ name: 'TScrambleText' });

const props = withDefaults(
  defineProps<{
    text: string;
    /** Milliseconds to settle. */
    duration?: number;
  }>(),
  { duration: 900 },
);

const root = useTemplateRef<HTMLElement>('root');
const state = useReveal(root, () => false);
const noise = ref<string>();
const resolved = computed(() => scrambleTextVariants());

let cancel: (() => void) | undefined;
function play() {
  cancel?.();
  const el = root.value;
  if (!el || !motionAllowed(el)) return;
  cancel = tween(props.duration, (progress) => {
    noise.value = progress < 1 ? scrambleFrame(props.text, progress) : undefined;
  });
}
watch([state, () => props.text], () => {
  if (state.value === 'shown') play();
});
onBeforeUnmount(() => cancel?.());
</script>

<template>
  <span
    ref="root"
    :class="resolved.class"
    v-bind="resolved.attrs"
    @pointerenter="hasFinePointer() && play()"
  >
    <span class="t-scramble-text__text">{{ text }}</span>
    <span class="t-scramble-text__glyphs" aria-hidden="true">{{ noise ?? text }}</span>
  </span>
</template>
