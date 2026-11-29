<script setup lang="ts">
import { TGatherSelect } from '@tessen-ui/vue';

const items = [
  { value: 'one', label: 'Study 1', icon: '🔶' },
  { value: 'two', label: 'Study 2', icon: '🔷' },
  { value: 'three', label: 'Study 3', icon: '🟢' },
  { value: 'four', label: 'Study 4', icon: '🟣' },
];
</script>

<template>
  <TGatherSelect :items="items" />
</template>
