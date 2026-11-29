<script setup lang="ts">
import { odometerVariants } from '@tessen-ui/core/contracts/odometer';
import { formatCount } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';
import { useReveal } from '../../internal/use-reveal.js';

defineOptions({ name: 'TOdometer' });

const props = withDefaults(
  defineProps<{
    value: number;
    /** Fraction digits. */
    decimals?: number;
    /** BCP 47 locale of the formatting. */
    locale?: string;
  }>(),
  { decimals: 0, locale: undefined },
);

const root = useTemplateRef<HTMLElement>('root');
const state = useReveal(root, () => false);
const text = computed(() => formatCount(props.value, props.locale, props.decimals));
// Keyed from the right, so units stay units when the number gains a digit.
const places = computed(() =>
  [...text.value].map((char, index, all) => ({
    char,
    place: all.length - index,
    digit: /\d/.test(char) ? Number(char) : undefined,
  })),
);
const resolved = computed(() => odometerVariants());
</script>

<template>
  <span ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <span class="t-odometer__value">{{ text }}</span>
    <span class="t-odometer__digits" aria-hidden="true">
      <template v-for="part in places" :key="part.place">
        <span v-if="part.digit !== undefined" class="t-odometer__slot">
          <span
            class="t-odometer__reel"
            :style="{ '--_digit': state === 'hidden' ? 0 : part.digit, '--_place': part.place }"
          >
            <span v-for="n in 10" :key="n">{{ n - 1 }}</span>
          </span>
        </span>
        <span v-else>{{ part.char }}</span>
      </template>
    </span>
  </span>
</template>
