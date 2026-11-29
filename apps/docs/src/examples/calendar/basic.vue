<script setup lang="ts">
import { TCalendar, TStack } from '@tessen-ui/vue';
import { ref } from 'vue';

const date = ref('2026-03-12');
</script>

<template>
<TStack gap="2">
  <TCalendar v-model="date" min="2026-03-01" max="2026-04-30" />
  <span>Selected: {{ date }}</span>
</TStack>
</template>
