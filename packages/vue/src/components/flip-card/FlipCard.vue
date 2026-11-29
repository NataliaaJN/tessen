<script setup lang="ts">
import { flipCardVariants } from '@tessen-ui/core/contracts/flip-card';
import { computed, ref } from 'vue';

defineOptions({ name: 'TFlipCard' });

const props = withDefaults(
  defineProps<{
    axis?: 'y' | 'x';
    defaultFlipped?: boolean;
    /** Text of the button that turns the card. */
    flipLabel?: string;
  }>(),
  { axis: undefined, flipLabel: 'Flip card' },
);
defineSlots<{ front?(): unknown; back?(): unknown }>();

const flipped = ref(props.defaultFlipped);
const resolved = computed(() => flipCardVariants({ axis: props.axis }));
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" :data-flipped="flipped ? '' : undefined">
    <div class="t-flip-card__inner">
      <div
        class="t-flip-card__face"
        data-face="front"
        :aria-hidden="flipped ? 'true' : undefined"
        :inert="flipped"
      >
        <slot name="front" />
      </div>
      <div
        class="t-flip-card__face"
        data-face="back"
        :aria-hidden="flipped ? undefined : 'true'"
        :inert="!flipped"
      >
        <slot name="back" />
      </div>
    </div>
    <button
      type="button"
      class="t-button"
      data-variant="outline"
      data-size="sm"
      :aria-pressed="flipped"
      @click="flipped = !flipped"
    >
      {{ flipLabel }}
    </button>
  </div>
</template>
