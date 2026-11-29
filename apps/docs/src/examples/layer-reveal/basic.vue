<script setup lang="ts">
import { TLayerReveal } from '@tessen-ui/vue';

const items = [
  { value: 'base', title: 'Foundations', description: 'Tokens and type.' },
  { value: 'material', title: 'Materials', description: 'Surfaces and light.' },
  { value: 'experience', title: 'Experience', description: 'What people touch.' },
];
</script>

<template>
  <TLayerReveal :items="items" />
</template>
