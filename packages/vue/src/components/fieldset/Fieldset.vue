<script setup lang="ts">
import { fieldsetVariants } from '@tessen-ui/core/contracts/fieldset';
import { computed } from 'vue';

defineOptions({ name: 'TFieldset' });

const props = withDefaults(
  defineProps<{
    /** Names the group. Use the `legend` slot for richer content. */
    legend: string;
    variant?: 'outline' | 'plain';
    disabled?: boolean;
  }>(),
  { variant: undefined },
);
defineSlots<{ default?(): unknown; legend?(): unknown }>();

const resolved = computed(() => fieldsetVariants({ variant: props.variant }));
</script>

<template>
  <fieldset :class="resolved.class" v-bind="resolved.attrs" :disabled="disabled">
    <legend class="t-fieldset__legend">
      <slot name="legend">{{ legend }}</slot>
    </legend>
    <slot />
  </fieldset>
</template>
