<script setup lang="ts">
import { TTideMenu } from '@tessen-ui/vue';

const items = [
  { value: 'write', title: 'Write', description: 'Give an idea room.', icon: '✏️' },
  { value: 'color', title: 'Color', description: 'Set the mood.', icon: '🎨' },
  { value: 'sound', title: 'Sound', description: 'Add a rhythm.', icon: '🎵' },
];
</script>

<template>
  <TTideMenu :items="items" />
</template>
