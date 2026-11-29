<script setup lang="ts">
import { TUnderlayNav } from '@tessen-ui/vue';

const items = [{"value":"idea","label":"Idea","icon":"💡"},{"value":"form","label":"Form","icon":"📐"},{"value":"detail","label":"Detail","icon":"🔍"},{"value":"ship","label":"Ship","icon":"📦"}];
</script>

<template>
  <TUnderlayNav label="Menu" :items="items">Page content</TUnderlayNav>
</template>
