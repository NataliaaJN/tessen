<script setup lang="ts">
import { cardStackVariants } from '@tessen-ui/core/contracts/card-stack';
import type { StackItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TCardStack' });

const props = withDefaults(
  defineProps<{
    items: StackItem[];
    defaultExpanded?: boolean;
    expandLabel?: string;
    collapseLabel?: string;
  }>(),
  { expandLabel: 'Show all', collapseLabel: 'Collapse' },
);

const expanded = ref(props.defaultExpanded);
const resolved = computed(() => cardStackVariants());
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-expanded="expanded ? '' : undefined"
    :style="{ '--_count': items.length }"
  >
    <ul class="t-card-stack__list">
      <li
        v-for="(item, index) in items"
        :key="item.value"
        class="t-card-stack__item"
        :aria-hidden="!expanded && index > 0 ? 'true' : undefined"
        :style="{ '--_i': index }"
      >
        <span class="t-card-stack__title">{{ item.title }}</span>
        <span v-if="item.description" class="t-card-stack__description">{{
          item.description
        }}</span>
      </li>
    </ul>
    <button
      type="button"
      class="t-button"
      data-variant="ghost"
      data-size="sm"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      {{ expanded ? collapseLabel : expandLabel }}
    </button>
  </div>
</template>
