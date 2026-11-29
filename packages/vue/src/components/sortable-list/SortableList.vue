<script setup lang="ts">
import { sortableListVariants } from '@tessen-ui/core/contracts/sortable-list';
import { motionAllowed, moveItem, type MotionItem } from '@tessen-ui/core/motion';
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TSortableList' });

const props = withDefaults(
  defineProps<{
    items: MotionItem[];
    moveUpLabel?: string;
    moveDownLabel?: string;
  }>(),
  { moveUpLabel: 'Move up', moveDownLabel: 'Move down' },
);
const emit = defineEmits<{
  /** The new order, as item values. */
  reorder: [values: string[]];
}>();

const list = useTemplateRef<HTMLElement>('list');
const order = ref([...props.items]);
const dragging = ref<string>();
watch(
  () => props.items,
  (items) => (order.value = [...items]),
);
const resolved = computed(() => sortableListVariants());

const rows = () => [...(list.value?.children ?? [])] as HTMLElement[];

/** Applies the move, then plays each row from where it was to where it is now (FLIP). */
async function move(from: number, to: number) {
  const next = moveItem(order.value, from, to);
  if (next.every((item, index) => item === order.value[index])) return;
  const before = new Map(rows().map((row) => [row.dataset['value'], row.offsetTop]));
  order.value = next;
  emit(
    'reorder',
    next.map((item) => item.value),
  );
  await nextTick();
  for (const row of rows()) {
    const delta = (before.get(row.dataset['value']) ?? row.offsetTop) - row.offsetTop;
    if (!delta || typeof row.animate !== 'function' || !motionAllowed(row)) continue;
    row.animate([{ translate: `0 ${delta}px` }, { translate: '0 0' }], {
      duration: 260,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
    });
  }
}
function enter(index: number) {
  const from = order.value.findIndex((item) => item.value === dragging.value);
  if (from >= 0) void move(from, index);
}
function start(event: DragEvent, value: string) {
  dragging.value = value;
  event.dataTransfer?.setData('text/plain', value);
}
</script>

<template>
  <ol ref="list" :class="resolved.class" v-bind="resolved.attrs">
    <li
      v-for="(item, index) in order"
      :key="item.value"
      class="t-sortable-list__item"
      draggable="true"
      :data-value="item.value"
      :data-dragging="dragging === item.value ? '' : undefined"
      @dragstart="start($event, item.value)"
      @dragenter.prevent="enter(index)"
      @dragover.prevent
      @drop.prevent
      @dragend="dragging = undefined"
    >
      <span class="t-sortable-list__label">{{ item.label }}</span>
      <button
        type="button"
        class="t-sortable-list__move"
        :aria-label="`${moveUpLabel}: ${item.label}`"
        :disabled="index === 0"
        @click="move(index, index - 1)"
      >
        <span aria-hidden="true">↑</span>
      </button>
      <button
        type="button"
        class="t-sortable-list__move"
        :aria-label="`${moveDownLabel}: ${item.label}`"
        :disabled="index === order.length - 1"
        @click="move(index, index + 1)"
      >
        <span aria-hidden="true">↓</span>
      </button>
    </li>
  </ol>
</template>
