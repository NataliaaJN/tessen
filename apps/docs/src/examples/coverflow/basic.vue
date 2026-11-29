<script setup lang="ts">
import { TCoverflow } from '@tessen-ui/vue';

const items = [
  { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
  { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
  { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
  { value: 'workshop', title: 'Workshop', description: 'Tools and materials.', icon: '🛠️' },
  { value: 'terrace', title: 'Terrace', description: 'Fresh air for a break.', icon: '🌅' },
];
</script>

<template>
  <TCoverflow :items="items" />
</template>
