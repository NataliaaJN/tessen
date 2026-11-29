<script setup lang="ts">
import { floatingMenuVariants } from '@tessen-ui/core/contracts/floating-menu';
import type { MotionItem } from '@tessen-ui/core/motion';
import { computed, ref, useId, useTemplateRef } from 'vue';

defineOptions({ name: 'TFloatingMenu' });

const props = defineProps<{
  /** Text of the button that unfolds the menu. */
  label: string;
  items: MotionItem[];
  defaultOpen?: boolean;
}>();
const emit = defineEmits<{ select: [value: string] }>();

const open = ref(props.defaultOpen);
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const panel = useId();
const resolved = computed(() => floatingMenuVariants());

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
    <ul :id="panel" class="t-floating-menu__panel" :inert="!open">
      <li v-for="(item, index) in items" :key="item.value">
        <button
          type="button"
          class="t-floating-menu__item"
          :style="{ '--_i': index }"
          @click="choose(item.value)"
        >
          {{ item.label }}
        </button>
      </li>
    </ul>
    <button
      ref="trigger"
      type="button"
      class="t-button"
      data-variant="primary"
      data-size="md"
      :aria-expanded="open"
      :aria-controls="panel"
      @click="open = !open"
    >
      {{ label }}
    </button>
  </div>
</template>
