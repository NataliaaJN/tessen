<script setup lang="ts">
import { receiptVariants } from '@tessen-ui/core/contracts/receipt';
import type { StackItem } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TReceipt' });

defineProps<{
  title: string;
  /** Each line: `title` on the left, `description` (the amount) on the right. */
  items: StackItem[];
  /** Feeds the paper out. */
  open?: boolean;
}>();

const resolved = computed(() => receiptVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" :data-open="open ? '' : undefined">
    <div class="t-receipt__slot" aria-hidden="true" />
    <div class="t-receipt__mouth" :aria-hidden="open ? undefined : 'true'">
      <div class="t-receipt__clip">
        <div class="t-receipt__paper">
          <p class="t-receipt__title">{{ title }}</p>
          <ul class="t-receipt__lines">
            <li v-for="item in items" :key="item.value" class="t-receipt__line">
              <span>{{ item.title }}</span>
              <span>{{ item.description }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
