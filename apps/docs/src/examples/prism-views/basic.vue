<script setup lang="ts">
import { TPrismViews } from '@tessen-ui/vue';

const items = [
  { value: 'ideas', title: 'Ideas', stat: '08', description: 'Open possibilities' },
  { value: 'doing', title: 'Doing', stat: '03', description: 'With full attention' },
  { value: 'done', title: 'Done', stat: '05', description: 'A little closer' },
];
</script>

<template>
  <TPrismViews :items="items" />
</template>
