<script setup lang="ts">
import { TDrawer, TDrawerClose, TDrawerContent, TDrawerDescription, TDrawerTitle, TDrawerTrigger } from '@tessen-ui/vue';
</script>

<template>
  <TDrawer>
    <TDrawerTrigger>
      Open filters
    </TDrawerTrigger>
    <TDrawerContent side="end">
      <TDrawerTitle>Filters</TDrawerTitle>
      <TDrawerDescription>Narrow down the results.</TDrawerDescription>
      <TDrawerClose>
        Close
      </TDrawerClose>
    </TDrawerContent>
  </TDrawer>
</template>
