<script setup lang="ts">
import { TStepper } from '@tessen-ui/vue';

const steps = [
  { title: 'Account', description: 'Email and password' },
  { title: 'Profile' },
  { title: 'Review' },
];
</script>

<template>
  <TStepper aria-label="Sign up" :steps="steps" :current="1" />
</template>
