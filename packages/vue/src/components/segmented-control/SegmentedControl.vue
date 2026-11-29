<script setup lang="ts">
import { segmentedControlVariants } from '@tessen-ui/core/contracts/segmented-control';
import { computed, useId } from 'vue';
import { provideSegmented } from './segmented-context.js';

defineOptions({ name: 'TSegmentedControl' });

const props = withDefaults(
  defineProps<{
    /** Initial value when `v-model` is not used. */
    defaultValue?: string;
    /** Shared `name` of the radios (form participation). Generated when omitted. */
    name?: string;
    size?: 'md' | 'sm' | 'lg';
    /** Fills the available width with equal segments. */
    block?: boolean;
    disabled?: boolean;
  }>(),
  { defaultValue: undefined, name: undefined, size: undefined },
);
const model = defineModel<string>();
defineSlots<{ default?(): unknown }>();

const uid = useId();
const resolved = computed(() => segmentedControlVariants({ size: props.size, block: props.block }));

provideSegmented({
  name: computed(() => props.name ?? `t-segmented-${uid}`),
  value: computed(() => model.value ?? props.defaultValue),
  disabled: computed(() => props.disabled),
  select: (next) => (model.value = next),
});
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" role="radiogroup">
    <slot />
  </div>
</template>
