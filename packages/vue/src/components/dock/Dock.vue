<script setup lang="ts">
import { dockVariants } from '@tessen-ui/core/contracts/dock';
import type { MotionItem } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TDock' });

const props = defineProps<{ items: MotionItem[]; defaultValue?: string }>();
const model = defineModel<string>();

const current = computed(() => model.value ?? props.defaultValue);
const resolved = computed(() => dockVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" role="toolbar">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      class="t-dock__item"
      :title="item.label"
      :aria-pressed="current === item.value"
      @click="model = item.value"
    >
      <span aria-hidden="true">{{ item.icon ?? item.label.charAt(0) }}</span>
      <span class="t-dock__label">{{ item.label }}</span>
    </button>
  </div>
</template>
