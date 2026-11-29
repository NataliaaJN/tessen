<script setup lang="ts">
import { TCard, TCompareSlider } from '@tessen-ui/vue';
</script>

<template>
  <TCompareSlider ><template #before><TCard>Sketch</TCard></template><template #after><TCard>Final</TCard></template></TCompareSlider>
</template>
