<script setup lang="ts">
import { TFlipGrid } from '@tessen-ui/vue';

const items = [{"value":"paper","label":"Paper","group":"Matter"},{"value":"glass","label":"Glass","group":"Matter"},{"value":"grid","label":"Grid","group":"Form"},{"value":"type","label":"Type","group":"Form"}];
</script>

<template>
  <TFlipGrid :items="items" />
</template>
