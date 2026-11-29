<script setup lang="ts">
import { TScrollTop } from '@tessen-ui/vue';

const lines = Array.from({ length: 30 }, (_, i) => `Line ${i + 1}`);
</script>

<template>
<div id="scroll-demo" style="block-size: 14rem; overflow: auto">
  <p v-for="line in lines" :key="line">{{ line }}</p>
  <TScrollTop target="#scroll-demo" :threshold="80" placement="sticky" />
</div>
</template>
