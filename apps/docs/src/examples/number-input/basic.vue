<script setup lang="ts">
import { TNumberInput, TStack } from '@tessen-ui/vue';
import { ref } from 'vue';

const quantity = ref<number | null>(2);
</script>

<template>
<TStack gap="2">
  <TNumberInput v-model="quantity" aria-label="Quantity" :min="0" :max="10" />
  <span>Quantity: {{ quantity ?? 'empty' }}</span>
</TStack>
</template>
