<script setup lang="ts">
import { coverflowVariants } from '@tessen-ui/core/contracts/coverflow';
import {
  ringOffset,
  swipeStep,
  holdSwipe,
  wrapIndex,
  type GalleryItem,
} from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TCoverflow' });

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

const active = ref(0);
const resolved = computed(() => coverflowVariants());
const offsetOf = (index: number) => ringOffset(index, active.value, props.items.length);
let press: { x: number; at: number } | undefined;

function go(index: number) {
  const next = wrapIndex(index, 0, props.items.length);
  const item = props.items[next];
  if (next === active.value || !item) return;
  active.value = next;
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
    @keydown.left="go(active - 1)"
    @keydown.right="go(active + 1)"
  >
    <ul class="t-coverflow__stage" @pointerdown="down" @pointermove="move" @pointerup="up">
      <li
        v-for="(item, index) in items"
        :key="item.value"
        class="t-coverflow__slide"
        :data-far="Math.abs(offsetOf(index)) > 2 ? '' : undefined"
        :style="{
          '--_i': index,
          '--_offset': offsetOf(index),
          '--_side': Math.sign(offsetOf(index)),
          '--_depth': Math.abs(offsetOf(index)),
        }"
      >
        <button
          type="button"
          class="t-coverflow__card"
          :aria-current="offsetOf(index) === 0 ? 'true' : undefined"
          :tabindex="Math.abs(offsetOf(index)) > 1 ? -1 : 0"
          @click="go(index)"
        >
          <span class="t-coverflow__icon" aria-hidden="true">{{ item.icon }}</span>
          <span class="t-coverflow__title">{{ item.title }}</span>
        </button>
      </li>
    </ul>
    <div class="t-coverflow__controls">
      <button
        type="button"
        class="t-coverflow__arrow t-coverflow__previous"
        :aria-label="previousLabel"
        @click="go(active - 1)"
      >
        ‹
      </button>
      <span class="t-coverflow__caption" aria-live="polite">{{
        items[active]?.description ?? items[active]?.title
      }}</span>
      <button
        type="button"
        class="t-coverflow__arrow t-coverflow__next"
        :aria-label="nextLabel"
        @click="go(active + 1)"
      >
        ›
      </button>
    </div>
  </div>
</template>
