<script setup lang="ts">
import { TStack, TTag } from '@tessen-ui/vue';
</script>

<template>
  <TStack direction="horizontal" gap="2" wrap>
    <TTag>Neutral</TTag>
    <TTag tone="brand">Brand</TTag>
    <TTag tone="success">Success</TTag>
    <TTag tone="warning">Warning</TTag>
    <TTag tone="danger" removable remove-label="Remove Danger">Danger</TTag>
  </TStack>
</template>
