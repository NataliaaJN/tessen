<script setup lang="ts">
import { TCardDeck } from '@tessen-ui/vue';

const items = [
  { value: 'idea', title: 'Idea', description: 'Drag me away' },
  { value: 'form', title: 'Form', description: 'Then the next one' },
  { value: 'detail', title: 'Detail', description: 'Flick or drag' },
  { value: 'ship', title: 'Ship', description: 'Round we go' },
];
</script>

<template>
  <TCardDeck :items="items" />
</template>
