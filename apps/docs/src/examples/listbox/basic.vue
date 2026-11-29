<script setup lang="ts">
import { TListbox } from '@tessen-ui/vue';
import { ref } from 'vue';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
  { value: 'mango', label: 'Mango' },
];
const chosen = ref<string | string[]>('apple');
</script>

<template>
<TListbox v-model="chosen" :items="fruits" aria-label="Fruit" />
</template>
