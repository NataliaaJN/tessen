<script setup lang="ts">
import { swapGridVariants } from '@tessen-ui/core/contracts/swap-grid';
import { createSwap, swapItems, type MotionItem } from '@tessen-ui/core/motion';
import { computed, nextTick, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TSwapGrid' });

const props = withDefaults(
  defineProps<{
    items: MotionItem[];
    /** Accessible name of the grid: say how to swap. */
    label?: string;
  }>(),
  { label: 'Choose two pieces to swap them' },
);
const emit = defineEmits<{
  /** The new order, as item values. */
  swap: [values: string[]];
}>();

const list = useTemplateRef<HTMLElement>('list');
const order = ref<string[]>([]);
const selected = ref<string>();
watch(
  () => props.items,
  (items) => (order.value = items.map((item) => item.value)),
  { immediate: true },
);
const ordered = computed(() =>
  order.value.flatMap((value) => props.items.filter((item) => item.value === value)),
);
const resolved = computed(() => swapGridVariants());

const swap = createSwap({
  list: () => list.value,
  swap: (a, b) => {
    order.value = swapItems(order.value, order.value.indexOf(a), order.value.indexOf(b));
    emit('swap', order.value);
    void nextTick(() => swap.rendered());
  },
});
onBeforeUnmount(() => swap.destroy());

function choose(value: string, event: MouseEvent) {
  if (swap.wasDrag(event.detail)) return;
  if (selected.value === undefined) {
    selected.value = value;
    return;
  }
  if (selected.value !== value) swap.exchange(selected.value, value);
  selected.value = undefined;
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <ul ref="list" class="t-swap-grid__list" :aria-label="label">
      <li
        v-for="item in ordered"
        :key="item.value"
        class="t-swap-grid__item"
        :data-value="item.value"
        @pointerdown="swap.press(item.value, $event)"
      >
        <button
          type="button"
          class="t-swap-grid__piece"
          :aria-pressed="selected === item.value"
          @click="choose(item.value, $event)"
        >
          <span v-if="item.icon" class="t-swap-grid__icon" aria-hidden="true">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>
