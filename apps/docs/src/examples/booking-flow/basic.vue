<script setup lang="ts">
import { TBookingFlow } from '@tessen-ui/vue';

const days = [
  { value: 'mon', weekday: 'Mon', label: '16', times: [
      '09:00',
      '11:30',
      '16:00',
    ] },
  { value: 'tue', weekday: 'Tue', label: '17', times: [
      '10:00',
      '12:30',
    ] },
  { value: 'wed', weekday: 'Wed', label: '18', times: [
      '09:30',
      '15:00',
      '17:30',
    ] },
  { value: 'thu', weekday: 'Thu', label: '19', times: [
      '11:00',
      '13:00',
    ] },
];
</script>

<template>
  <TBookingFlow :days="days" />
</template>
