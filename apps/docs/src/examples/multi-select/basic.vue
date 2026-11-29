<script setup lang="ts">
import { TMultiSelect } from '@tessen-ui/vue';
import { ref } from 'vue';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
  { value: 'mango', label: 'Mango' },
];
const chosen = ref(['apple']);
</script>

<template>
<TMultiSelect v-model="chosen" label="Fruits" :items="fruits" />
</template>
