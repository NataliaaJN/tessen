<script setup lang="ts">
import { veilVariants } from '@tessen-ui/core/contracts/veil';
import { computed, ref } from 'vue';

defineOptions({ name: 'TVeil' });

const props = withDefaults(
  defineProps<{ defaultRevealed?: boolean; revealLabel?: string; hideLabel?: string }>(),
  { revealLabel: 'Show', hideLabel: 'Hide' },
);
defineSlots<{ default?(): unknown }>();

const revealed = ref(props.defaultRevealed);
const resolved = computed(() => veilVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" :data-revealed="revealed ? '' : undefined">
    <div class="t-veil__content" :aria-hidden="revealed ? undefined : 'true'" :inert="!revealed">
      <slot />
    </div>
    <button
      type="button"
      class="t-button"
      data-variant="outline"
      data-size="sm"
      :aria-expanded="revealed"
      @click="revealed = !revealed"
    >
      {{ revealed ? hideLabel : revealLabel }}
    </button>
  </div>
</template>
