<script setup lang="ts">
import { progressCarouselVariants } from '@tessen-ui/core/contracts/progress-carousel';
import { wrapIndex, type GalleryItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TProgressCarousel' });

const props = withDefaults(
  defineProps<{
    items: GalleryItem[];
    /** Accessible name of the carousel. */
    label?: string;
    pauseLabel?: string;
    playLabel?: string;
  }>(),
  { label: 'Carousel', pauseLabel: 'Pause', playLabel: 'Play' },
);
const emit = defineEmits<{ valueChange: [value: string] }>();

const active = ref(0);
const stopped = ref(false);
const hovered = ref(false);
const focused = ref(false);
const paused = computed(() => stopped.value || hovered.value || focused.value);
const resolved = computed(() => progressCarouselVariants());

function go(index: number) {
  const next = wrapIndex(index, 0, props.items.length);
  const item = props.items[next];
  if (!item) return;
  active.value = next;
  emit('valueChange', item.value);
}

function blur(event: FocusEvent) {
  const root = event.currentTarget as HTMLElement;
  if (!root.contains(event.relatedTarget as Node | null)) focused.value = false;
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    role="group"
    aria-roledescription="carousel"
    :aria-label="label"
    :data-paused="paused ? '' : undefined"
    @pointerenter="hovered = $event.pointerType === 'mouse'"
    @pointerleave="hovered = false"
    @focusin="focused = true"
    @focusout="blur"
  >
    <ul class="t-progress-carousel__stage" :aria-live="paused ? 'polite' : 'off'">
      <li
        v-for="(item, index) in items"
        :key="item.value"
        class="t-progress-carousel__slide"
        :data-active="index === active ? '' : undefined"
        :aria-hidden="index === active ? undefined : true"
        :style="{ '--_i': index }"
      >
        <span v-if="item.icon" class="t-progress-carousel__icon" aria-hidden="true">{{
          item.icon
        }}</span>
        <span v-if="item.description">{{ item.description }}</span>
      </li>
    </ul>
    <div class="t-progress-carousel__tabs">
      <button
        v-for="(item, index) in items"
        :key="item.value"
        type="button"
        class="t-progress-carousel__tab"
        :aria-current="index === active ? 'true' : undefined"
        @click="go(index)"
      >
        <span>{{ item.title }}</span>
        <span class="t-progress-carousel__track" aria-hidden="true">
          <!-- The end of the bar is the clock: pausing it pauses the rotation. -->
          <span
            v-if="index === active"
            :key="active"
            class="t-progress-carousel__bar"
            @animationend="go(active + 1)"
          />
        </span>
      </button>
    </div>
    <button
      type="button"
      class="t-button t-progress-carousel__toggle"
      data-variant="ghost"
      data-size="sm"
      @click="stopped = !stopped"
    >
      {{ stopped ? playLabel : pauseLabel }}
    </button>
  </div>
</template>
