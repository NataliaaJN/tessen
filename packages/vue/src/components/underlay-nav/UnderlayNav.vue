<script setup lang="ts">
import { underlayNavVariants } from '@tessen-ui/core/contracts/underlay-nav';
import type { MotionItem } from '@tessen-ui/core/motion';
import { computed, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TUnderlayNav' });

const props = defineProps<{
  /** Text of the button that moves the page aside. */
  label: string;
  items: MotionItem[];
  defaultOpen?: boolean;
}>();
const emit = defineEmits<{ select: [value: string] }>();
defineSlots<{ default?(): unknown }>();

const open = ref(props.defaultOpen);
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const resolved = computed(() => underlayNavVariants());

function close() {
  open.value = false;
  trigger.value?.focus();
}
function choose(value: string) {
  emit('select', value);
  close();
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-open="open ? '' : undefined"
    @keydown.esc="close"
  >
    <nav class="t-underlay-nav__menu" :aria-label="label" :inert="!open">
      <button
        v-for="(item, index) in items"
        :key="item.value"
        type="button"
        class="t-underlay-nav__item"
        :style="{ '--_i': index }"
        @click="choose(item.value)"
      >
        {{ item.label }}
      </button>
    </nav>
    <div class="t-underlay-nav__page">
      <button
        ref="trigger"
        type="button"
        class="t-button"
        data-variant="outline"
        data-size="sm"
        :aria-expanded="open"
        @click="open = !open"
      >
        {{ label }}
      </button>
      <div :inert="open"><slot /></div>
    </div>
  </div>
</template>
