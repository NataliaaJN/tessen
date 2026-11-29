<script setup lang="ts">
import { revealVariants } from '@tessen-ui/core/contracts/reveal';
import { computed, useTemplateRef } from 'vue';
import { useReveal } from '../../internal/use-reveal.js';

defineOptions({ name: 'TReveal' });

const props = withDefaults(
  defineProps<{
    effect?: 'up' | 'fade' | 'scale' | 'blur';
    /** Reveals the direct children one after another instead of the block. */
    stagger?: boolean;
    /** Hides again when it leaves the viewport. */
    repeat?: boolean;
  }>(),
  { effect: undefined },
);
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLElement>('root');
const state = useReveal(root, () => props.repeat);
const resolved = computed(() => revealVariants({ effect: props.effect, stagger: props.stagger }));
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs" :data-state="state">
    <slot />
  </div>
</template>
