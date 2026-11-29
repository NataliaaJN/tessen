<script setup lang="ts">
import { TCardStack } from '@tessen-ui/vue';

const items = [{"value":"cover","title":"New cover proposal","description":"1 min ago"},{"value":"type","title":"Comments on the type","description":"2 min ago"},{"value":"ready","title":"The review is ready","description":"3 min ago"}];
</script>

<template>
  <TCardStack :items="items" />
</template>
