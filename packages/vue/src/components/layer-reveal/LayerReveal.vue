<script setup lang="ts">
import { layerRevealVariants } from '@tessen-ui/core/contracts/layer-reveal';
import type { StackItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TLayerReveal' });

const props = withDefaults(
  defineProps<{
    /** The layers, from the bottom one to the one on top. */
    items: StackItem[];
    /** Accessible name of the button that separates the layers. */
    label?: string;
    defaultOpen?: boolean;
  }>(),
  { label: 'Show the layers' },
);
const open = ref(props.defaultOpen);
const resolved = computed(() => layerRevealVariants());
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-open="open ? '' : undefined"
    :style="{ '--_count': items.length }"
  >
    <button
      type="button"
      class="t-layer-reveal__stack"
      :aria-label="label"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span
        v-for="(item, index) in items"
        :key="item.value"
        class="t-layer-reveal__layer"
        aria-hidden="true"
        :style="{ '--_i': index }"
      >
        <span class="t-layer-reveal__title">{{ item.title }}</span>
      </span>
    </button>
    <ol class="t-visually-hidden">
      <li v-for="item in items" :key="item.value">
        {{ item.title }}<template v-if="item.description">: {{ item.description }}</template>
      </li>
    </ol>
  </div>
</template>
