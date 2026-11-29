<script setup lang="ts">
import { morphIslandVariants } from '@tessen-ui/core/contracts/morph-island';
import { computed, ref, useId, useTemplateRef } from 'vue';

defineOptions({ name: 'TMorphIsland' });

const props = defineProps<{
  /** Text of the pill. */
  label: string;
  defaultOpen?: boolean;
}>();
defineSlots<{ default?(): unknown }>();

const open = ref(props.defaultOpen);
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const region = useId();
const resolved = computed(() => morphIslandVariants());

function escape() {
  open.value = false;
  trigger.value?.focus();
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-open="open ? '' : undefined"
    @keydown.esc="escape"
  >
    <button
      ref="trigger"
      type="button"
      class="t-morph-island__trigger"
      :aria-expanded="open"
      :aria-controls="region"
      @click="open = !open"
    >
      {{ label }}
    </button>
    <div :id="region" class="t-morph-island__region" :inert="!open">
      <div class="t-morph-island__clip">
        <div class="t-morph-island__content"><slot /></div>
      </div>
    </div>
  </div>
</template>
