<script setup lang="ts">
import { TDock } from '@tessen-ui/vue';

const items = [{"value":"draw","label":"Draw","icon":"✏️"},{"value":"save","label":"Save","icon":"💾"},{"value":"color","label":"Color","icon":"🎨"}];
</script>

<template>
  <TDock aria-label="Tools" :items="items" />
</template>
