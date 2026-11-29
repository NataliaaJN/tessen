<script setup lang="ts">
import { TButton, TToolbar, TToolbarSeparator } from '@tessen-ui/vue';
</script>

<template>
<TToolbar aria-label="Text format">
  <TButton variant="ghost" size="sm">Bold</TButton>
  <TButton variant="ghost" size="sm">Italic</TButton>
  <TToolbarSeparator />
  <TButton variant="ghost" size="sm">Link</TButton>
</TToolbar>
</template>
