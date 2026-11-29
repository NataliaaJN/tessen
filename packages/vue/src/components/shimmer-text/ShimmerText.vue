<script setup lang="ts">
import { shimmerTextVariants } from '@tessen-ui/core/contracts/shimmer-text';
import { computed } from 'vue';

defineOptions({ name: 'TShimmerText' });

const props = defineProps<{ paused?: boolean }>();
defineSlots<{ default?(): unknown }>();

const resolved = computed(() => shimmerTextVariants({ paused: props.paused }));
</script>

<template>
  <span :class="resolved.class" v-bind="resolved.attrs"><slot /></span>
</template>
