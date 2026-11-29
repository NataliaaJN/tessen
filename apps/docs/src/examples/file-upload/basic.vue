<script setup lang="ts">
import { TFileUpload } from '@tessen-ui/vue';
</script>

<template>
<TFileUpload
  label="Attachments"
  hint="PDF or images, up to 2 MB each"
  accept=".pdf,image/*"
  :max-size="2000000"
  multiple
/>
</template>
