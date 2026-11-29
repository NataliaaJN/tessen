<script setup lang="ts">
import { TRadialGallery } from '@tessen-ui/vue';

const items = [{"value":"idea","label":"Idea","icon":"💡"},{"value":"form","label":"Form","icon":"📐"},{"value":"detail","label":"Detail","icon":"🔍"},{"value":"ship","label":"Ship","icon":"📦"}];
</script>

<template>
  <TRadialGallery aria-label="Gallery" :items="items" />
</template>
