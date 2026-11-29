<script setup lang="ts">
import { orbitMenuVariants } from '@tessen-ui/core/contracts/orbit-menu';
import { orbitSide, type MotionItem } from '@tessen-ui/core/motion';
import { computed, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TOrbitMenu' });

const props = withDefaults(
  defineProps<{
    items: MotionItem[];
    /** Accessible name of the central button. */
    label?: string;
    defaultOpen?: boolean;
  }>(),
  { label: 'Actions' },
);
const emit = defineEmits<{ select: [value: string] }>();

const open = ref(props.defaultOpen);
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const resolved = computed(() => orbitMenuVariants());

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
    <button
      ref="trigger"
      type="button"
      class="t-orbit-menu__trigger"
      :aria-label="label"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span aria-hidden="true">+</span>
    </button>
    <button
      v-for="(item, index) in items"
      :key="item.value"
      type="button"
      class="t-orbit-menu__item"
      :data-side="orbitSide(index, items.length)"
      :title="item.label"
      :inert="!open"
      :style="{ '--_i': index, '--_angle': `${(index * 360) / items.length - 90}deg` }"
      @click="choose(item.value)"
    >
      <span aria-hidden="true">{{ item.icon ?? item.label.charAt(0) }}</span>
      <span class="t-orbit-menu__label">{{ item.label }}</span>
    </button>
  </div>
</template>
