<script setup lang="ts">
import { TTree } from '@tessen-ui/vue';

const files = [
  {
    value: 'src',
    label: 'src',
    children: [
      { value: 'app', label: 'App' },
      { value: 'main', label: 'main' },
    ],
  },
  { value: 'readme', label: 'README' },
];
</script>

<template>
<TTree :items="files" :default-expanded="['src']" aria-label="Project files" />
</template>
