<script setup lang="ts">
import { wavyTextVariants } from '@tessen-ui/core/contracts/wavy-text';
import { computed } from 'vue';

defineOptions({ name: 'TWavyText' });

defineProps<{ text: string }>();

const resolved = computed(() => wavyTextVariants());
</script>

<template>
  <span :class="resolved.class" v-bind="resolved.attrs">
    <span class="t-wavy-text__text">{{ text }}</span>
    <span aria-hidden="true"
      ><span
        v-for="(letter, index) in [...text]"
        :key="index"
        class="t-wavy-text__letter"
        :style="{ '--_i': index }"
        >{{ letter }}</span
      ></span
    >
  </span>
</template>
