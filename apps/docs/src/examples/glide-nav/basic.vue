<script setup lang="ts">
import { TGlideNav } from '@tessen-ui/vue';

const items = [{"value":"ideas","label":"Ideas"},{"value":"doing","label":"In progress"},{"value":"done","label":"Done"}];
</script>

<template>
  <TGlideNav aria-label="Board" :items="items" />
</template>
