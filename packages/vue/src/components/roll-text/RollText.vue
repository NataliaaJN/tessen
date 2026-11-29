<script setup lang="ts">
import { rollTextVariants } from '@tessen-ui/core/contracts/roll-text';
import { computed } from 'vue';

defineOptions({ name: 'TRollText' });

defineProps<{ text: string }>();

const resolved = computed(() => rollTextVariants());
</script>

<template>
  <span :class="resolved.class" v-bind="resolved.attrs">
    <span class="t-roll-text__text">{{ text }}</span>
    <span aria-hidden="true"
      ><span v-for="(letter, index) in [...text]" :key="index" class="t-roll-text__letter"
        ><span class="t-roll-text__reel" :style="{ '--_i': index }"
          ><span>{{ letter }}</span
          ><span>{{ letter }}</span></span
        ></span
      ></span
    >
  </span>
</template>
