<script setup lang="ts">
import { TSplitter } from '@tessen-ui/vue';
import { ref } from 'vue';

const size = ref(35);
</script>

<template>
<TSplitter v-model:size="size" :min="20" :max="80">
  <template #start>
    <p style="padding: 0 1rem">Navigation ({{ size }}%)</p>
  </template>
  <template #end>
    <p style="padding: 0 1rem">Content</p>
  </template>
</TSplitter>
</template>
