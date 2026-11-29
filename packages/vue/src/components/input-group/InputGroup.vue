<script setup lang="ts">
import { inputGroupVariants } from '@tessen-ui/core/contracts/input-group';

defineOptions({ name: 'TInputGroup' });
defineSlots<{ default?(): unknown }>();

const resolved = inputGroupVariants({});
// Add `role="group"` and a name when it helps.
</script>

<template>
  <div :class="resolved.class"><slot /></div>
</template>
