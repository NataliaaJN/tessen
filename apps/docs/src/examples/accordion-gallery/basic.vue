<script setup lang="ts">
import { TAccordionGallery } from '@tessen-ui/vue';

const items = [
  { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
  { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
  { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
  { value: 'workshop', title: 'Workshop', description: 'Tools and materials.', icon: '🛠️' },
];
</script>

<template>
  <TAccordionGallery :items="items" />
</template>
