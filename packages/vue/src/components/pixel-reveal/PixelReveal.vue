<script setup lang="ts">
import { pixelRevealVariants } from '@tessen-ui/core/contracts/pixel-reveal';
import { scatter } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';
import { useReveal } from '../../internal/use-reveal.js';

defineOptions({ name: 'TPixelReveal' });

defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLElement>('root');
const state = useReveal(root, () => false);
const resolved = computed(() => pixelRevealVariants());
const cells = scatter(48);
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs" :data-state="state">
    <div class="t-pixel-reveal__content"><slot /></div>
    <span class="t-pixel-reveal__cover" aria-hidden="true">
      <span
        v-for="(rank, index) in cells"
        :key="index"
        class="t-pixel-reveal__cell"
        :style="{ '--_rank': rank }"
      />
    </span>
  </div>
</template>
