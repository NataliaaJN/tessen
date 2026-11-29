<script setup lang="ts">
import { transferBridgeVariants } from '@tessen-ui/core/contracts/transfer-bridge';
import { flyTo, type MotionItem } from '@tessen-ui/core/motion';
import { computed, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TTransferBridge' });

const props = withDefaults(
  defineProps<{
    items: MotionItem[];
    /** Name of the destination. */
    targetLabel?: string;
    actionLabel?: string;
    resetLabel?: string;
  }>(),
  {
    targetLabel: 'In your collection',
    actionLabel: 'Move selection',
    resetLabel: 'Bring them back',
  },
);
const emit = defineEmits<{
  /** Every value now in the destination. */
  transfer: [values: string[]];
}>();

const root = useTemplateRef<HTMLElement>('root');
const target = useTemplateRef<HTMLElement>('target');
const selected = ref<string[]>([]);
const moved = ref<string[]>([]);
const resetting = computed(
  () => !selected.value.length && moved.value.length === props.items.length,
);
const resolved = computed(() => transferBridgeVariants());

function toggle(value: string) {
  selected.value = selected.value.includes(value)
    ? selected.value.filter((entry) => entry !== value)
    : [...selected.value, value];
}

function act() {
  if (!selected.value.length) {
    moved.value = [];
  } else {
    selected.value.forEach((value, index) => {
      const piece = root.value?.querySelector(`[data-value="${value}"]`);
      if (piece) flyTo(root.value, piece, target.value, index * 70);
    });
    moved.value = [...moved.value, ...selected.value];
    selected.value = [];
  }
  emit('transfer', moved.value);
}
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <div class="t-transfer-bridge__scene">
      <ul class="t-transfer-bridge__origin">
        <li v-for="item in items" :key="item.value">
          <button
            type="button"
            class="t-transfer-bridge__piece"
            :data-value="item.value"
            :aria-label="item.label"
            :aria-pressed="selected.includes(item.value)"
            :disabled="moved.includes(item.value)"
            @click="toggle(item.value)"
          >
            <span aria-hidden="true">{{ item.icon ?? item.label.charAt(0) }}</span>
          </button>
        </li>
      </ul>
      <div ref="target" class="t-transfer-bridge__target" role="status">
        <span :key="moved.length" class="t-transfer-bridge__count">{{ moved.length }}</span>
        <span>{{ targetLabel }}</span>
      </div>
    </div>
    <button
      type="button"
      class="t-button t-transfer-bridge__action"
      data-variant="secondary"
      data-size="sm"
      :disabled="!selected.length && moved.length < items.length"
      @click="act"
    >
      {{ resetting ? resetLabel : actionLabel }}
    </button>
  </div>
</template>
