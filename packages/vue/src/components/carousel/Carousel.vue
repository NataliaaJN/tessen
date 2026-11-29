<script setup lang="ts">
import { carouselVariants } from '@tessen-ui/core/contracts/carousel';
import {
  motionAllowed,
  nearestSlide,
  settle,
  slideLeft,
  type GalleryItem,
} from '@tessen-ui/core/motion';
import { computed, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TCarousel' });

const props = withDefaults(
  defineProps<{
    items: GalleryItem[];
    /** Accessible name of the carousel. */
    label?: string;
    previousLabel?: string;
    nextLabel?: string;
  }>(),
  { label: 'Carousel', previousLabel: 'Previous slide', nextLabel: 'Next slide' },
);
const emit = defineEmits<{ valueChange: [value: string] }>();

const list = useTemplateRef<HTMLElement>('list');
const active = ref(0);
const resolved = computed(() => carouselVariants());

function mark(index: number) {
  const item = props.items[index];
  if (index === active.value || !item) return;
  active.value = index;
  emit('valueChange', item.value);
}

const whenStill = settle();
function scrolled() {
  whenStill(() => list.value && mark(nearestSlide(list.value)));
}

function go(index: number) {
  const box = list.value;
  if (!box || !props.items[index]) return;
  mark(index);
  const behavior = motionAllowed(box) ? 'smooth' : 'auto';
  box.scrollTo?.({ left: slideLeft(box, index), behavior });
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    role="group"
    aria-roledescription="carousel"
    :aria-label="label"
  >
    <!-- Dragging or swiping scrolls natively; once still, the dots catch up. -->
    <ul ref="list" class="t-carousel__list" tabindex="0" @scroll="scrolled">
      <li
        v-for="(item, index) in items"
        :key="item.value"
        class="t-carousel__slide"
        :data-active="index === active ? '' : undefined"
        :style="{ '--_i': index }"
      >
        <span v-if="item.icon" class="t-carousel__icon" aria-hidden="true">{{ item.icon }}</span>
        <span class="t-carousel__title">{{ item.title }}</span>
        <span v-if="item.description">{{ item.description }}</span>
      </li>
    </ul>
    <div class="t-carousel__controls">
      <button
        type="button"
        class="t-carousel__arrow t-carousel__previous"
        :aria-label="previousLabel"
        :disabled="active === 0"
        @click="go(active - 1)"
      >
        ‹
      </button>
      <button
        v-for="(item, index) in items"
        :key="item.value"
        type="button"
        class="t-carousel__dot"
        :aria-label="item.title"
        :aria-current="index === active ? 'true' : undefined"
        @click="go(index)"
      />
      <button
        type="button"
        class="t-carousel__arrow t-carousel__next"
        :aria-label="nextLabel"
        :disabled="active >= items.length - 1"
        @click="go(active + 1)"
      >
        ›
      </button>
    </div>
  </div>
</template>
