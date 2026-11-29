<script setup lang="ts">
import { TDepthTrail } from '@tessen-ui/vue';

const items = [
  { value: 'collection', title: 'Collection', description: 'A level to discover.', icon: '📁' },
  { value: 'materials', title: 'Materials', description: 'One step deeper.', icon: '🧱' },
  { value: 'piece', title: 'Porcelain', description: 'You reached the piece.', icon: '🏺' },
];
</script>

<template>
  <TDepthTrail :items="items" />
</template>
