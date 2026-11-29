<script setup lang="ts">
import { signatureVariants } from '@tessen-ui/core/contracts/signature';
import { computed } from 'vue';

defineOptions({ name: 'TSignature' });

const props = withDefaults(
  defineProps<{
    /** `d` of the line to draw. */
    path: string;
    /** `viewBox` that frames the line. */
    viewBox?: string;
    /** Accessible name of the drawing. */
    label: string;
    loop?: boolean;
  }>(),
  { viewBox: '0 0 200 60' },
);

const resolved = computed(() => signatureVariants({ loop: props.loop }));
</script>

<template>
  <svg
    :class="resolved.class"
    v-bind="resolved.attrs"
    :viewBox="viewBox"
    width="200"
    role="img"
    :aria-label="label"
  >
    <path class="t-signature__path" :d="path" pathLength="1" />
  </svg>
</template>
