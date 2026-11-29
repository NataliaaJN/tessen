<script setup lang="ts">
import { TDatePicker } from '@tessen-ui/vue';
import { ref } from 'vue';

const date = ref('');
</script>

<template>
<TDatePicker v-model="date" label="Delivery date" />
</template>
