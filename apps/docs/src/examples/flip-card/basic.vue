<script setup lang="ts">
import { TCard, TFlipCard } from '@tessen-ui/vue';
</script>

<template>
  <TFlipCard ><template #front><TCard>Front</TCard></template><template #back><TCard>Back</TCard></template></TFlipCard>
</template>
