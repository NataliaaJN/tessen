<script setup lang="ts">
import { stackingCardsVariants } from '@tessen-ui/core/contracts/stacking-cards';
import { stackCovered, type StackItem } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';

defineOptions({ name: 'TStackingCards' });

withDefaults(
  defineProps<{
    items: StackItem[];
    /** Accessible name of the scrolling area. */
    label?: string;
  }>(),
  { label: 'Cards' },
);

const list = useTemplateRef<HTMLElement>('list');
const resolved = computed(() => stackingCardsVariants());
const cover = () => list.value && stackCovered(list.value.children);
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <div
      class="t-stacking-cards__scroll"
      role="region"
      :aria-label="label"
      tabindex="0"
      @scroll="cover"
    >
      <ul ref="list" class="t-stacking-cards__list">
        <li
          v-for="(item, index) in items"
          :key="item.value"
          class="t-stacking-cards__card"
          :style="{ '--_i': index }"
        >
          <span class="t-stacking-cards__title">{{ item.title }}</span>
          <span v-if="item.description" class="t-stacking-cards__description">{{
            item.description
          }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
