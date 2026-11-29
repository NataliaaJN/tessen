<script setup lang="ts">
import { TReceipt } from '@tessen-ui/vue';

const items = [{"value":"plan","title":"Pro plan","description":"192.00"},{"value":"total","title":"Total paid","description":"230.40"}];
</script>

<template>
  <TReceipt title="Receipt" :items="items" />
</template>
