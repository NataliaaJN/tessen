<script setup lang="ts">
import { cardFanVariants } from '@tessen-ui/core/contracts/card-fan';
import type { MotionItem } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TCardFan' });

const props = defineProps<{ items: MotionItem[]; defaultValue?: string }>();
const model = defineModel<string>();

const current = computed(() => model.value ?? props.defaultValue);
const resolved = computed(() => cardFanVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" role="group">
    <button
      v-for="(item, index) in items"
      :key="item.value"
      type="button"
      class="t-card-fan__card"
      :aria-pressed="current === item.value"
      :style="{ '--_offset': index - (items.length - 1) / 2 }"
      @click="model = item.value"
    >
      <span v-if="item.icon" class="t-card-fan__icon" aria-hidden="true">{{ item.icon }}</span>
      <span>{{ item.label }}</span>
    </button>
  </div>
</template>
