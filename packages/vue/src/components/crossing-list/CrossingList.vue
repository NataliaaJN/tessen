<script setup lang="ts">
import { crossingListVariants } from '@tessen-ui/core/contracts/crossing-list';
import { travelPlay, travelSnapshot, type MotionItem } from '@tessen-ui/core/motion';
import { computed, nextTick, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TCrossingList' });

const props = withDefaults(
  defineProps<{ items: MotionItem[]; todoLabel?: string; doneLabel?: string }>(),
  { todoLabel: 'To do', doneLabel: 'Done' },
);
const emit = defineEmits<{
  /** The values now on the done side. */
  valueChange: [done: string[]];
}>();

const root = useTemplateRef<HTMLElement>('root');
const done = ref<string[]>([]);
const columns = computed(() =>
  [false, true].map((finished) => ({
    finished,
    title: finished ? props.doneLabel : props.todoLabel,
    list: props.items.filter((item) => done.value.includes(item.value) === finished),
  })),
);
const resolved = computed(() => crossingListVariants());

async function cross(value: string) {
  const before = travelSnapshot(root.value);
  done.value = done.value.includes(value)
    ? done.value.filter((entry) => entry !== value)
    : [...done.value, value];
  emit('valueChange', done.value);
  await nextTick();
  root.value
    ?.querySelector<HTMLElement>(`[data-travel="${value}"]`)
    ?.focus({ preventScroll: true });
  travelPlay(root.value, before);
}
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <div
      v-for="column in columns"
      :key="String(column.finished)"
      class="t-crossing-list__column"
      :data-done="column.finished ? '' : undefined"
    >
      <span class="t-crossing-list__heading">
        {{ column.title }}
        <span :key="column.list.length" class="t-crossing-list__count">{{
          column.list.length
        }}</span>
      </span>
      <ul class="t-crossing-list__list" :aria-label="column.title">
        <li v-for="item in column.list" :key="item.value">
          <button
            type="button"
            class="t-crossing-list__item"
            :data-travel="item.value"
            @click="cross(item.value)"
          >
            <span aria-hidden="true">{{ column.finished ? '✓' : (item.icon ?? '○') }}</span>
            <span>{{ item.label }}</span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
