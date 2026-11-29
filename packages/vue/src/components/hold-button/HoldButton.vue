<script setup lang="ts">
import { holdButtonVariants } from '@tessen-ui/core/contracts/hold-button';
import { createHold, type HoldState } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, ref } from 'vue';

defineOptions({ name: 'THoldButton' });

const props = withDefaults(
  defineProps<{
    tone?: 'default' | 'danger';
    size?: 'md' | 'sm' | 'lg';
    /** Milliseconds the button must be held. */
    duration?: number;
    disabled?: boolean;
  }>(),
  { tone: undefined, size: undefined, duration: 1500 },
);
const emit = defineEmits<{
  /** The hold was completed. */
  confirm: [];
}>();
defineSlots<{ default?(): unknown }>();

const state = ref<HoldState>('idle');
const hold = createHold({
  duration: () => props.duration,
  onState: (next) => (state.value = next),
  onConfirm: () => emit('confirm'),
});
onBeforeUnmount(() => hold.destroy());
const resolved = computed(() => holdButtonVariants({ tone: props.tone, size: props.size }));

const isHoldKey = (key: string) => key === ' ' || key === 'Enter';
function keydown(event: KeyboardEvent) {
  if (event.key === 'Escape') hold.release();
  if (!isHoldKey(event.key)) return;
  // Stops the native click, which would count as an assistive-technology activation.
  event.preventDefault();
  if (!event.repeat) hold.press();
}
function keyup(event: KeyboardEvent) {
  if (!isHoldKey(event.key)) return;
  event.preventDefault();
  hold.release();
}
function pointerdown(event: PointerEvent) {
  if (event.button === 0) hold.press();
}
function click(event: MouseEvent) {
  if (event.detail === 0) hold.activate();
}
</script>

<template>
  <button
    type="button"
    :class="resolved.class"
    v-bind="resolved.attrs"
    :style="{ '--_hold': `${duration}ms` }"
    :data-state="state"
    :disabled="disabled"
    aria-description="Press and hold to confirm"
    @pointerdown="pointerdown"
    @pointerup="hold.release()"
    @pointerleave="hold.release()"
    @pointercancel="hold.release()"
    @blur="hold.release()"
    @keydown="keydown"
    @keyup="keyup"
    @click="click"
    @contextmenu.prevent
  >
    <span class="t-hold-button__label"><slot /></span>
    <span class="t-hold-button__fill" aria-hidden="true"><slot /></span>
  </button>
</template>
