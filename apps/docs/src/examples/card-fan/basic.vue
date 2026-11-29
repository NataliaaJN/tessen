<script setup lang="ts">
import { TCardFan } from '@tessen-ui/vue';

const items = [{"value":"idea","label":"Idea","icon":"💡"},{"value":"form","label":"Form","icon":"📐"},{"value":"detail","label":"Detail","icon":"🔍"}];
</script>

<template>
  <TCardFan aria-label="Hand" :items="items" />
</template>
