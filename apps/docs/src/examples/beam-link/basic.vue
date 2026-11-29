<script setup lang="ts">
import { TBeamLink } from '@tessen-ui/vue';

const items = [
  { value: 'mail', label: 'Mail', icon: '✉️' },
  { value: 'files', label: 'Files', icon: '📁' },
  { value: 'chat', label: 'Chat', icon: '💬' },
];
</script>

<template>
  <TBeamLink :items="items" hub="Inbox" />
</template>
