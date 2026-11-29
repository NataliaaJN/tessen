<script setup lang="ts">
import { TField, TFieldLabel, TFieldset, TInput } from '@tessen-ui/vue';
</script>

<template>
<TFieldset legend="Shipping address">
  <TField>
    <TFieldLabel>Street</TFieldLabel>
    <TInput autocomplete="street-address" />
  </TField>
  <TField>
    <TFieldLabel>City</TFieldLabel>
    <TInput autocomplete="address-level2" />
  </TField>
</TFieldset>
</template>
