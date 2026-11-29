<script setup lang="ts">
import { useSegmented } from './segmented-context.js';

defineOptions({ name: 'TSegmentedControlItem' });

defineProps<{ value: string; disabled?: boolean }>();
defineSlots<{ default?(): unknown }>();

const group = useSegmented();
</script>

<template>
  <label class="t-segmented__item">
    <input
      class="t-segmented__input"
      type="radio"
      :name="group.name.value"
      :value="value"
      :checked="group.value.value === value"
      :disabled="disabled || group.disabled.value"
      @change="group.select(value)"
    />
    <span class="t-segmented__label"><slot /></span>
  </label>
</template>
