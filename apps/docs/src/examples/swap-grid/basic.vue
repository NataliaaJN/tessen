<script setup lang="ts">
import { TSwapGrid } from '@tessen-ui/vue';

const items = [
  { value: 'notes', label: 'Notes', icon: '📝' },
  { value: 'music', label: 'Music', icon: '🎧' },
  { value: 'photos', label: 'Photos', icon: '📷' },
  { value: 'map', label: 'Map', icon: '🧭' },
  { value: 'chat', label: 'Chat', icon: '💬' },
  { value: 'files', label: 'Files', icon: '📁' },
];
</script>

<template>
  <TSwapGrid :items="items" />
</template>
