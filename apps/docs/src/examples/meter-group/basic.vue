<script setup lang="ts">
import { TMeterGroup } from '@tessen-ui/vue';

const usage = [
  { label: 'Photos', value: 42 },
  { label: 'Video', value: 28, tone: 'warning' as const },
  { label: 'Documents', value: 12, tone: 'success' as const },
];
</script>

<template>
<TMeterGroup :items="usage" aria-label="Storage used" />
</template>
