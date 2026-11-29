<script setup lang="ts">
import { TPointerTrail } from '@tessen-ui/vue';

const items = [{"value":"idea","label":"Idea","icon":"💡"},{"value":"form","label":"Form","icon":"📐"},{"value":"detail","label":"Detail","icon":"🔍"},{"value":"ship","label":"Ship","icon":"📦"}];
</script>

<template>
  <TPointerTrail :items="items">Move across this area</TPointerTrail>
</template>
