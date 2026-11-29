<script setup lang="ts">
import { splitFlapVariants } from '@tessen-ui/core/contracts/split-flap';
import { every, flapNext, motionAllowed } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TSplitFlap' });

const props = withDefaults(
  defineProps<{
    text: string;
    /** Milliseconds per flap. */
    speed?: number;
  }>(),
  { speed: 70 },
);

const root = useTemplateRef<HTMLElement>('root');
const goal = computed(() => props.text.toUpperCase());
const shown = ref(goal.value);
const resolved = computed(() => splitFlapVariants());
let stop: (() => void) | undefined;

/** Turns every cell from what `from` shows to the current text. */
function turn(from: string) {
  stop?.();
  if (!root.value || !motionAllowed(root.value)) {
    shown.value = goal.value;
    return;
  }
  const target = [...goal.value];
  let cells = target.map((_, index) => [...from][index] ?? ' ');
  shown.value = cells.join('');
  stop = every(props.speed, () => {
    cells = cells.map((cell, index) => flapNext(cell, target[index] as string));
    shown.value = cells.join('');
    if (shown.value === goal.value) stop?.();
  });
}
// The first run starts from a blank board.
onMounted(() => turn(''));
watch([goal, () => props.speed], () => turn(shown.value));
onBeforeUnmount(() => stop?.());
</script>

<template>
  <span ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <span class="t-visually-hidden">{{ text }}</span>
    <span class="t-split-flap__board" aria-hidden="true">
      <span
        v-for="(char, index) in [...shown]"
        :key="`${index}-${char}`"
        class="t-split-flap__cell"
        >{{ char }}</span
      >
    </span>
  </span>
</template>
