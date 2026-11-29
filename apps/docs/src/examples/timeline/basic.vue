<script setup lang="ts">
import { TTimeline, TTimelineItem } from '@tessen-ui/vue';
</script>

<template>
  <TTimeline aria-label="Release history">
    <TTimelineItem title="Released" time="Today" tone="success">Version 1.2 is live.</TTimelineItem>
    <TTimelineItem title="Reviewed" time="Yesterday" tone="brand">Two approvals.</TTimelineItem>
    <TTimelineItem title="Opened" time="Monday" />
  </TTimeline>
</template>
