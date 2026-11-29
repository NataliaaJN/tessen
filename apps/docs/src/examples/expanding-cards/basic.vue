<script setup lang="ts">
import { TExpandingCards } from '@tessen-ui/vue';

const items = [
  { value: 'research', title: 'Research', description: 'Look closely before drawing.' },
  { value: 'sketch', title: 'Sketch', description: 'Try many, keep few.' },
  { value: 'build', title: 'Build', description: 'Make it real and test it.' },
  { value: 'ship', title: 'Ship', description: 'Let people use it.' },
];
</script>

<template>
  <TExpandingCards :items="items" />
</template>
