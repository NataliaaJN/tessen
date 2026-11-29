<script setup lang="ts">
import { TButton, TInput, TInputGroup, TInputGroupAddon, TStack } from '@tessen-ui/vue';
</script>

<template>
<TStack gap="3">
  <TInputGroup>
    <TInputGroupAddon>https://</TInputGroupAddon>
    <TInput aria-label="Domain" placeholder="example.com" />
  </TInputGroup>
  <TInputGroup>
    <TInput aria-label="Coupon" placeholder="Coupon code" />
    <TButton variant="secondary">Apply</TButton>
  </TInputGroup>
</TStack>
</template>
