<script setup lang="ts">
import { TSlideshow } from '@tessen-ui/vue';

const items = [{"value":"one","title":"Observe","description":"Look a little slower."},{"value":"two","title":"Organise","description":"Everything finds its place."},{"value":"three","title":"Review","description":"One last look."}];
</script>

<template>
  <TSlideshow aria-label="Steps" :items="items" />
</template>
