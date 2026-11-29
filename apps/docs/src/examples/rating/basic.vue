<script setup lang="ts">
import { TRating, TStack } from '@tessen-ui/vue';
import { ref } from 'vue';

const stars = ref(3);
</script>

<template>
  <TStack gap="4">
    <TStack gap="1">
      <span>Rate your order: {{ stars }} of 5</span>
      <TRating v-model="stars" aria-label="Rate your order" />
    </TStack>
    <TStack gap="1">
      <span>Average from other buyers (read only)</span>
      <TRating aria-label="Average" read-only :default-value="4" size="sm" />
    </TStack>
  </TStack>
</template>
