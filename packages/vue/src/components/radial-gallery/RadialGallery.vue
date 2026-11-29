<script setup lang="ts">
import { radialGalleryVariants } from '@tessen-ui/core/contracts/radial-gallery';
import { orbitPoint, shortestTurn, type MotionItem } from '@tessen-ui/core/motion';
import { computed, ref, watch } from 'vue';

defineOptions({ name: 'TRadialGallery' });

const props = defineProps<{ items: MotionItem[]; defaultValue?: string }>();
const model = defineModel<string>();

const current = computed(() => model.value ?? props.defaultValue ?? props.items[0]?.value);
const index = computed(() => props.items.findIndex((item) => item.value === current.value));
const heading = () => -(Math.max(index.value, 0) / Math.max(props.items.length, 1)) * 360;
// The wheel remembers its angle so it always turns the short way.
const turn = ref(heading());
watch(index, () => (turn.value = shortestTurn(turn.value, heading())));
const resolved = computed(() => radialGalleryVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" role="group">
    <div class="t-radial-gallery__wheel" :style="{ '--_turn': `${turn}deg` }">
      <button
        v-for="(item, at) in items"
        :key="item.value"
        type="button"
        class="t-radial-gallery__item"
        :title="item.label"
        :aria-pressed="current === item.value"
        :style="{
          '--_x': orbitPoint(at, items.length).x,
          '--_y': orbitPoint(at, items.length).y,
        }"
        @click="model = item.value"
      >
        <span aria-hidden="true">{{ item.icon ?? item.label.charAt(0) }}</span>
        <span class="t-radial-gallery__label">{{ item.label }}</span>
      </button>
    </div>
    <span class="t-radial-gallery__caption" aria-live="polite">{{ items[index]?.label }}</span>
  </div>
</template>
