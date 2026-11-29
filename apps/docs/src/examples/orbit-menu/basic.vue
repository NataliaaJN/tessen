<script setup lang="ts">
import { TOrbitMenu } from '@tessen-ui/vue';

const items = [{"value":"draw","label":"Draw","icon":"✏️"},{"value":"save","label":"Save","icon":"💾"},{"value":"color","label":"Color","icon":"🎨"},{"value":"sort","label":"Sort","icon":"🗂️"}];
</script>

<template>
  <TOrbitMenu :items="items" />
</template>
