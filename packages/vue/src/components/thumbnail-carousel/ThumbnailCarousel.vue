<script setup lang="ts">
import { thumbnailCarouselVariants } from '@tessen-ui/core/contracts/thumbnail-carousel';
import { swipeStep, holdSwipe, type GalleryItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TThumbnailCarousel' });

const props = withDefaults(
  defineProps<{
    items: GalleryItem[];
    /** Accessible name of the carousel. */
    label?: string;
  }>(),
  { label: 'Gallery' },
);
const emit = defineEmits<{ valueChange: [value: string] }>();

const active = ref(0);
const resolved = computed(() => thumbnailCarouselVariants());
let press: { x: number; at: number } | undefined;

function go(index: number) {
  const item = props.items[index];
  if (index === active.value || !item) return;
  active.value = index;
  emit('valueChange', item.value);
}

function down(event: PointerEvent) {
  press = { x: event.clientX, at: event.timeStamp };
}

function move(event: PointerEvent) {
  if (press) holdSwipe(event.currentTarget, event.clientX - press.x, event.pointerId);
}

function up(event: PointerEvent) {
  const start = press;
  press = undefined;
  if (!start) return;
  const step = swipeStep(event.clientX - start.x, event.timeStamp - start.at);
  if (step) go(active.value + step);
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    role="group"
    aria-roledescription="carousel"
    :aria-label="label"
    :style="{ '--_active': active, '--_count': items.length }"
    @keydown.left="go(active - 1)"
    @keydown.right="go(active + 1)"
  >
    <div
      class="t-thumbnail-carousel__stage"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
    >
      <ul class="t-thumbnail-carousel__track" aria-live="polite">
        <li
          v-for="(item, index) in items"
          :key="item.value"
          class="t-thumbnail-carousel__slide"
          :aria-hidden="index === active ? undefined : true"
          :style="{ '--_i': index }"
        >
          <span class="t-thumbnail-carousel__icon" aria-hidden="true">{{ item.icon }}</span>
          <span class="t-thumbnail-carousel__title">{{ item.title }}</span>
          <span v-if="item.description">{{ item.description }}</span>
        </li>
      </ul>
    </div>
    <div class="t-thumbnail-carousel__thumbs">
      <span class="t-thumbnail-carousel__marker" aria-hidden="true" />
      <button
        v-for="(item, index) in items"
        :key="item.value"
        type="button"
        class="t-thumbnail-carousel__thumb"
        :aria-label="item.title"
        :aria-pressed="index === active"
        :style="{ '--_i': index }"
        @click="go(index)"
      >
        <span aria-hidden="true">{{ item.icon ?? index + 1 }}</span>
      </button>
    </div>
  </div>
</template>
