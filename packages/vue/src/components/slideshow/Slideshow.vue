<script setup lang="ts">
import { slideshowVariants } from '@tessen-ui/core/contracts/slideshow';
import { wrapIndex, type StackItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TSlideshow' });

const props = withDefaults(
  defineProps<{ items: StackItem[]; previousLabel?: string; nextLabel?: string }>(),
  { previousLabel: 'Previous', nextLabel: 'Next' },
);

const index = ref(0);
const resolved = computed(() => slideshowVariants());
const go = (step: number) => (index.value = wrapIndex(index.value, step, props.items.length));
function stateOf(at: number) {
  if (at === index.value) return 'active';
  return at === wrapIndex(index.value, -1, props.items.length) ? 'past' : 'next';
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" role="group" aria-roledescription="carousel">
    <div class="t-slideshow__stage" aria-live="polite">
      <div
        v-for="(item, at) in items"
        :key="item.value"
        class="t-slideshow__slide"
        :data-state="stateOf(at)"
        :aria-hidden="at === index ? undefined : 'true'"
      >
        <span class="t-slideshow__title">{{ item.title }}</span>
        <span v-if="item.description" class="t-slideshow__description">{{ item.description }}</span>
      </div>
    </div>
    <div class="t-slideshow__controls">
      <button type="button" class="t-button" data-variant="ghost" data-size="sm" @click="go(-1)">
        {{ previousLabel }}
      </button>
      <span>{{ index + 1 }} / {{ items.length }}</span>
      <button type="button" class="t-button" data-variant="ghost" data-size="sm" @click="go(1)">
        {{ nextLabel }}
      </button>
    </div>
  </div>
</template>
