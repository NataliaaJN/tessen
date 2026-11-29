<script setup lang="ts">
import { textRevealVariants } from '@tessen-ui/core/contracts/text-reveal';
import { splitWords } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';
import { useReveal } from '../../internal/use-reveal.js';

defineOptions({ name: 'TTextReveal' });

const props = withDefaults(
  defineProps<{
    /** The words to reveal. */
    text: string;
    effect?: 'rise' | 'blur';
  }>(),
  { effect: undefined },
);

const root = useTemplateRef<HTMLElement>('root');
const state = useReveal(root, () => false);
const words = computed(() => splitWords(props.text));
const resolved = computed(() => textRevealVariants({ effect: props.effect }));
</script>

<template>
  <span ref="root" :class="resolved.class" v-bind="resolved.attrs" :data-state="state">
    <span class="t-text-reveal__text">{{ text }}</span>
    <span class="t-text-reveal__words" aria-hidden="true">
      <template v-for="(word, index) in words" :key="index">
        <span class="t-text-reveal__mask">
          <span class="t-text-reveal__word" :style="{ '--_i': index }">{{ word }}</span>
        </span>
        {{ ' ' }}
      </template>
    </span>
  </span>
</template>
