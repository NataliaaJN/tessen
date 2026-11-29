<script setup lang="ts">
import { TTransferBridge } from '@tessen-ui/vue';

const items = [
  { value: 'doc', label: 'Document', icon: '📄' },
  { value: 'image', label: 'Image', icon: '🖼️' },
  { value: 'layers', label: 'Layers', icon: '🗂️' },
  { value: 'note', label: 'Note', icon: '📝' },
];
</script>

<template>
  <TTransferBridge :items="items" />
</template>
