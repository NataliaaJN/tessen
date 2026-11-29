<script setup lang="ts">
import { TField, TFieldDescription, TFieldLabel, TPasswordInput } from '@tessen-ui/vue';
</script>

<template>
<TField>
  <TFieldLabel>New password</TFieldLabel>
  <TPasswordInput autocomplete="new-password" />
  <TFieldDescription>At least 12 characters.</TFieldDescription>
</TField>
</template>
