<script setup lang="ts">
import { gatherSelectVariants } from '@tessen-ui/core/contracts/gather-select';
import type { MotionItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TGatherSelect' });

withDefaults(
  defineProps<{
    items: MotionItem[];
    actionLabel?: string;
    clearLabel?: string;
    /** Follows the count, as in "2 selected". */
    countLabel?: string;
  }>(),
  { actionLabel: 'Group', clearLabel: 'Clear', countLabel: 'selected' },
);
const emit = defineEmits<{
  /** The chosen values, when the action runs. */
  group: [values: string[]];
}>();

const selected = ref<string[]>([]);
const resolved = computed(() => gatherSelectVariants());

function toggle(value: string) {
  selected.value = selected.value.includes(value)
    ? selected.value.filter((entry) => entry !== value)
    : [...selected.value, value];
}

function run() {
  emit('group', selected.value);
  selected.value = [];
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <ul class="t-gather-select__grid">
      <li v-for="item in items" :key="item.value">
        <button
          type="button"
          class="t-gather-select__piece"
          :aria-pressed="selected.includes(item.value)"
          @click="toggle(item.value)"
        >
          <span v-if="item.icon" class="t-gather-select__icon" aria-hidden="true">{{
            item.icon
          }}</span>
          <span>{{ item.label }}</span>
        </button>
      </li>
    </ul>
    <div
      class="t-gather-select__tray"
      :data-open="selected.length ? '' : undefined"
      :inert="!selected.length"
    >
      <span role="status">
        <span :key="selected.length" class="t-gather-select__count">{{ selected.length }}</span>
        {{ countLabel }}
      </span>
      <button
        type="button"
        class="t-button t-gather-select__action"
        data-variant="primary"
        data-size="sm"
        :disabled="selected.length < 2"
        @click="run"
      >
        {{ actionLabel }}
      </button>
      <button
        type="button"
        class="t-button t-gather-select__clear"
        data-variant="ghost"
        data-size="sm"
        @click="selected = []"
      >
        {{ clearLabel }}
      </button>
    </div>
  </div>
</template>
