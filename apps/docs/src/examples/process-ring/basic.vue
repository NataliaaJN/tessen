<script setup lang="ts">
import { TProcessRing } from '@tessen-ui/vue';

const items = [
  { value: 'plan', label: 'Prepare', icon: '📄' },
  { value: 'review', label: 'Review', icon: '👀' },
  { value: 'approve', label: 'Approve', icon: '✅' },
  { value: 'send', label: 'Send', icon: '📨' },
];
</script>

<template>
  <TProcessRing :items="items" />
</template>
