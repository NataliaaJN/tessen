<script setup lang="ts">
import { processRingVariants } from '@tessen-ui/core/contracts/process-ring';
import { orbitPoint, type MotionItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TProcessRing' });

const props = withDefaults(
  defineProps<{
    /** The stages, in order. */
    items: MotionItem[];
    actionLabel?: string;
    resetLabel?: string;
    doneLabel?: string;
  }>(),
  { actionLabel: 'Complete', resetLabel: 'Start again', doneLabel: 'All done' },
);
const emit = defineEmits<{
  /** How many stages are complete. */
  progressChange: [completed: number];
}>();

const done = ref(0);
const current = computed(() => props.items[done.value]);
const resolved = computed(() => processRingVariants());

function advance() {
  done.value = current.value ? done.value + 1 : 0;
  emit('progressChange', done.value);
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-complete="current ? undefined : ''"
    :style="{ '--_share': items.length ? done / items.length : 0 }"
  >
    <div class="t-process-ring__orbit">
      <svg class="t-process-ring__track" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" />
        <circle class="t-process-ring__arc" cx="50" cy="50" r="44" pathLength="100" />
      </svg>
      <ol class="t-process-ring__stages">
        <li
          v-for="(item, index) in items"
          :key="item.value"
          class="t-process-ring__stage"
          :data-state="index < done ? 'done' : index === done ? 'current' : 'waiting'"
          :aria-current="index === done ? 'step' : undefined"
          :style="{
            '--_x': orbitPoint(index, items.length).x,
            '--_y': orbitPoint(index, items.length).y,
          }"
        >
          <span aria-hidden="true">{{ index < done ? '✓' : (item.icon ?? index + 1) }}</span>
          <span class="t-visually-hidden">{{ item.label }}</span>
        </li>
      </ol>
      <div class="t-process-ring__center" aria-live="polite">
        <span :key="done" class="t-process-ring__now">
          <span class="t-process-ring__number">{{
            current ? String(done + 1).padStart(2, '0') : '✓'
          }}</span>
          <span>{{ current ? current.label : doneLabel }}</span>
        </span>
      </div>
    </div>
    <button
      type="button"
      class="t-button t-process-ring__action"
      data-variant="secondary"
      data-size="sm"
      @click="advance"
    >
      {{ current ? `${actionLabel}: ${current.label}` : resetLabel }}
    </button>
  </div>
</template>
