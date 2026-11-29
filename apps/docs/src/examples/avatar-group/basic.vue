<script setup lang="ts">
import { TAvatarGroup } from '@tessen-ui/vue';

const team = [
  { name: 'Ada Lovelace' },
  { name: 'Alan Turing' },
  { name: 'Grace Hopper' },
  { name: 'Katherine Johnson' },
  { name: 'Margaret Hamilton' },
];
</script>

<template>
<TAvatarGroup :items="team" :max="3" aria-label="Project team" />
</template>
