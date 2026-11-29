<script setup lang="ts">
import { TStageDetail } from '@tessen-ui/vue';

const items = [
  { value: 'shape', title: 'Form', description: 'A surface, an intention and room to explore.', icon: '🔶' },
  { value: 'matter', title: 'Matter', description: 'What it is made of changes how it feels.', icon: '🟩' },
  { value: 'rhythm', title: 'Rhythm', description: 'Repetition and pause give it a pulse.', icon: '🟡' },
];
</script>

<template>
  <TStageDetail :items="items" />
</template>
