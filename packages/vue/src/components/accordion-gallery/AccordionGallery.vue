<script setup lang="ts">
import { accordionGalleryVariants } from '@tessen-ui/core/contracts/accordion-gallery';
import type { GalleryItem } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TAccordionGallery' });

const props = defineProps<{
  items: GalleryItem[];
  /** The panel open at first; the first one by default. */
  defaultValue?: string;
}>();
const model = defineModel<string>();

const current = computed(() => model.value ?? props.defaultValue ?? props.items[0]?.value);
const resolved = computed(() => accordionGalleryVariants());

function enter(event: PointerEvent, value: string) {
  if (event.pointerType === 'mouse') model.value = value;
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <ul class="t-accordion-gallery__list" :style="{ '--_count': items.length }">
      <li
        v-for="item in items"
        :key="item.value"
        class="t-accordion-gallery__item"
        :data-open="current === item.value ? '' : undefined"
        @pointerenter="enter($event, item.value)"
      >
        <button
          type="button"
          class="t-accordion-gallery__panel"
          :aria-label="item.title"
          :aria-pressed="current === item.value"
          @click="model = item.value"
        >
          <span v-if="item.icon" class="t-accordion-gallery__icon" aria-hidden="true">{{
            item.icon
          }}</span>
          <span class="t-accordion-gallery__text" aria-hidden="true">
            <span class="t-accordion-gallery__title">{{ item.title }}</span>
            <span v-if="item.description">{{ item.description }}</span>
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>
