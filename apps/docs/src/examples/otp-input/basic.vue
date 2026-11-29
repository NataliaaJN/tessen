<script setup lang="ts">
import { TOtpInput, TStack } from '@tessen-ui/vue';
import { ref } from 'vue';

const code = ref('');
</script>

<template>
<TStack gap="2">
  <span>Enter the code we sent you</span>
  <TOtpInput v-model="code" aria-label="Verification code" />
  <span>{{ code.length === 6 ? 'Code complete' : `${code.length} of 6` }}</span>
</TStack>
</template>
