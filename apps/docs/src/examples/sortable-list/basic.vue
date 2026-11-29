<script setup lang="ts">
import { TSortableList } from '@tessen-ui/vue';

const items = [{"value":"design","label":"Design"},{"value":"build","label":"Build"},{"value":"review","label":"Review"}];
</script>

<template>
  <TSortableList :items="items" />
</template>
