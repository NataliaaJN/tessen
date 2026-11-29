<script setup lang="ts">
import { splitRevealVariants } from '@tessen-ui/core/contracts/split-reveal';
import { computed, ref } from 'vue';

defineOptions({ name: 'TSplitReveal' });

const props = withDefaults(
  defineProps<{ defaultOpen?: boolean; openLabel?: string; closeLabel?: string }>(),
  { openLabel: 'Open', closeLabel: 'Close' },
);
defineSlots<{ default?(): unknown }>();

const open = ref(props.defaultOpen);
const resolved = computed(() => splitRevealVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" :data-open="open ? '' : undefined">
    <div class="t-split-reveal__content" :inert="!open" :aria-hidden="open ? undefined : 'true'">
      <slot />
    </div>
    <span class="t-split-reveal__half" data-half="top" aria-hidden="true" />
    <span class="t-split-reveal__half" data-half="bottom" aria-hidden="true" />
    <button
      type="button"
      class="t-button t-split-reveal__toggle"
      data-variant="primary"
      data-size="sm"
      :aria-expanded="open"
      @click="open = !open"
    >
      {{ open ? closeLabel : openLabel }}
    </button>
  </div>
</template>
