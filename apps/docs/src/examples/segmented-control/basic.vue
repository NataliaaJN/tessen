<script setup lang="ts">
import { TSegmentedControl, TSegmentedControlItem } from '@tessen-ui/vue';
</script>

<template>
  <TSegmentedControl aria-label="View" default-value="list">
    <TSegmentedControlItem value="list">List</TSegmentedControlItem>
    <TSegmentedControlItem value="board">Board</TSegmentedControlItem>
    <TSegmentedControlItem value="calendar">Calendar</TSegmentedControlItem>
  </TSegmentedControl>
</template>
