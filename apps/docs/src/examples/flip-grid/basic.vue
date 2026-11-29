<script setup lang="ts">
import { TFlipGrid } from '@tessen-ui/vue';

const items = [
  { value: 'paper', label: 'Paper', group: 'Matter' },
  { value: 'glass', label: 'Glass', group: 'Matter' },
  { value: 'metal', label: 'Metal', group: 'Matter' },
  { value: 'stone', label: 'Stone', group: 'Matter' },
  { value: 'grid', label: 'Grid', group: 'Form' },
  { value: 'type', label: 'Type', group: 'Form' },
  { value: 'line', label: 'Line', group: 'Form' },
  { value: 'curve', label: 'Curve', group: 'Form' },
];
</script>

<template>
  <TFlipGrid :items="items" :column-options="[4, 3, 2]" />
</template>
