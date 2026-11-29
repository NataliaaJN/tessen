<script setup lang="ts">
import { highlightVariants } from '@tessen-ui/core/contracts/highlight';
import { computed, useTemplateRef } from 'vue';
import { useReveal } from '../../internal/use-reveal.js';

defineOptions({ name: 'THighlight' });

const props = withDefaults(
  defineProps<{ effect?: 'marker' | 'underline' | 'strike' | 'circle' }>(),
  { effect: undefined },
);
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLElement>('root');
const state = useReveal(root, () => false);
const resolved = computed(() => highlightVariants({ effect: props.effect }));
</script>

<template>
  <span ref="root" :class="resolved.class" v-bind="resolved.attrs" :data-state="state"
    ><slot
  /></span>
</template>
