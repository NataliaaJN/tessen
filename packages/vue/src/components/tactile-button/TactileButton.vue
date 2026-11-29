<script setup lang="ts">
import { tactileButtonVariants } from '@tessen-ui/core/contracts/tactile-button';
import { computed } from 'vue';

defineOptions({ name: 'TTactileButton' });

const props = withDefaults(defineProps<{ tone?: 'primary' | 'neutral' | 'danger' }>(), {
  tone: undefined,
});
defineSlots<{ default?(): unknown }>();

const resolved = computed(() => tactileButtonVariants({ tone: props.tone }));
</script>

<template>
  <button type="button" :class="resolved.class" v-bind="resolved.attrs"><slot /></button>
</template>
