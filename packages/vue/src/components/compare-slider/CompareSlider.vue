<script setup lang="ts">
import { compareSliderVariants } from '@tessen-ui/core/contracts/compare-slider';
import { computed, ref } from 'vue';

defineOptions({ name: 'TCompareSlider' });

const props = withDefaults(
  defineProps<{
    /** Percentage of the first state shown at the start. */
    defaultValue?: number;
    /** Accessible name of the handle. */
    label?: string;
  }>(),
  { defaultValue: 50, label: 'Compare' },
);
defineSlots<{ before?(): unknown; after?(): unknown }>();

const value = ref(props.defaultValue);
const resolved = computed(() => compareSliderVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <div class="t-compare-slider__after"><slot name="after" /></div>
    <div class="t-compare-slider__before" :style="{ clipPath: `inset(0 ${100 - value}% 0 0)` }">
      <slot name="before" />
    </div>
    <span class="t-compare-slider__divider" aria-hidden="true" :style="{ left: `${value}%` }" />
    <input
      class="t-compare-slider__input"
      type="range"
      min="0"
      max="100"
      :value="value"
      :aria-label="label"
      @input="value = Number(($event.target as HTMLInputElement).value)"
    />
  </div>
</template>
