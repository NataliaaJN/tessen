<script setup lang="ts">
import { TLogoCarousel } from '@tessen-ui/vue';

const items = [{"value":"vue","label":"Vue"},{"value":"react","label":"React"},{"value":"tokens","label":"Tokens"},{"value":"themes","label":"Themes"},{"value":"motion","label":"Motion"},{"value":"access","label":"Access"}];
</script>

<template>
  <TLogoCarousel :items="items" />
</template>
