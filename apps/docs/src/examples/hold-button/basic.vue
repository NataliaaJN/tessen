<script setup lang="ts">
import { THoldButton } from '@tessen-ui/vue';
import { ref } from 'vue';

const deleted = ref(0);
</script>

<template>
  <THoldButton tone="danger" @confirm="deleted++">Hold to delete</THoldButton>
  <p aria-live="polite">Confirmed: {{ deleted }}</p>
</template>
