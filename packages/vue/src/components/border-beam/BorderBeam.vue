<script setup lang="ts">
import { borderBeamVariants } from '@tessen-ui/core/contracts/border-beam';
import { computed } from 'vue';

defineOptions({ name: 'TBorderBeam' });

defineSlots<{ default?(): unknown }>();
const resolved = computed(() => borderBeamVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs"><slot /></div>
</template>
