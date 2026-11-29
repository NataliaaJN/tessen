<script setup lang="ts">
import { TOOLBAR_CONTROLS, toolbarKey, toolbarVariants } from '@tessen-ui/core/contracts/toolbar';
import { computed, onMounted, onUpdated, useTemplateRef } from 'vue';

defineOptions({ name: 'TToolbar' });

const props = withDefaults(defineProps<{ orientation?: 'horizontal' | 'vertical' }>(), {
  orientation: 'horizontal',
});
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLElement>('root');
const resolved = computed(() => toolbarVariants({ orientation: props.orientation }));
let stop: HTMLElement | null = null;

const controls = () =>
  Array.from(root.value?.querySelectorAll<HTMLElement>(TOOLBAR_CONTROLS) ?? []);

/** One control is in the tab order; the rest are reached with the arrows. */
function rove(target?: HTMLElement) {
  const all = controls();
  const wanted = target ?? stop;
  stop = wanted && all.includes(wanted) ? wanted : (all[0] ?? null);
  for (const control of all) control.tabIndex = control === stop ? 0 : -1;
}
onMounted(() => rove());
onUpdated(() => rove());

function onFocusin(event: FocusEvent) {
  const target = event.target as HTMLElement;
  if (controls().includes(target)) rove(target);
}
function onKeydown(event: KeyboardEvent) {
  const target = event.target as HTMLElement;
  // Text fields keep their own arrow keys.
  if (event.defaultPrevented || target.matches('input, textarea, select')) return;
  const all = controls();
  const index = all.indexOf(target);
  if (index < 0) return;
  const next = toolbarKey(event.key, index, all.length, props.orientation === 'vertical');
  if (next === undefined) return;
  event.preventDefault();
  all[next]?.focus();
  rove(all[next]);
}
</script>

<template>
  <div
    ref="root"
    role="toolbar"
    :class="resolved.class"
    v-bind="resolved.attrs"
    :aria-orientation="orientation"
    @focusin="onFocusin"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>
