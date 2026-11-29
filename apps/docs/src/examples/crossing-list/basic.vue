<script setup lang="ts">
import { TCrossingList } from '@tessen-ui/vue';

const items = [
  { value: 'research', label: 'Research' },
  { value: 'prototype', label: 'Prototype' },
  { value: 'polish', label: 'Polish' },
];
</script>

<template>
  <TCrossingList :items="items" />
</template>
