<script setup lang="ts">
import { TFloatingMenu } from '@tessen-ui/vue';

const items = [{"value":"idea","label":"Idea","icon":"💡"},{"value":"form","label":"Form","icon":"📐"},{"value":"detail","label":"Detail","icon":"🔍"},{"value":"ship","label":"Ship","icon":"📦"}];
</script>

<template>
  <TFloatingMenu label="Menu" :items="items" />
</template>
