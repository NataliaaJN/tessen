<script setup lang="ts">
import { TProgressCarousel } from '@tessen-ui/vue';

const items = [
  { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
  { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
  { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
];
</script>

<template>
  <TProgressCarousel :items="items" />
</template>
