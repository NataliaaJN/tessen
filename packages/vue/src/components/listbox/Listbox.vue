<script setup lang="ts">
import {
  listboxVariants,
  matchOption,
  nextEnabled,
  toggleSelection,
  type ListboxItem,
} from '@tessen-ui/core/contracts/listbox';
import { computed, ref, useId } from 'vue';

defineOptions({ name: 'TListbox' });

const props = withDefaults(
  defineProps<{
    items: readonly ListboxItem[];
    /** Initial value when `v-model` is not used. */
    defaultValue?: string | string[];
    /** Name of the hidden inputs that carry the selection in a form. */
    name?: string;
    size?: 'md' | 'sm' | 'lg';
    multiple?: boolean;
    disabled?: boolean;
  }>(),
  { defaultValue: undefined, name: undefined, size: undefined },
);
/** A string in single mode, an array with `multiple`. */
const model = defineModel<string | string[]>();

const uid = useId();
const resolved = computed(() => listboxVariants({ size: props.size }));
const selected = computed(() => {
  const value = model.value ?? props.defaultValue;
  if (Array.isArray(value)) return value;
  return value ? [value] : [];
});
const active = ref<number | null>(null);
const current = computed(() => {
  if (active.value !== null) return active.value;
  const first = props.items.findIndex((i) => selected.value.includes(i.value) && !i.disabled);
  return first >= 0 ? first : nextEnabled(props.items, -1, 1);
});

function choose(index: number) {
  const item = props.items[index];
  if (props.disabled || !item || item.disabled) return;
  active.value = index;
  if (!props.multiple && selected.value.includes(item.value)) return;
  const next = toggleSelection(selected.value, item.value, props.multiple);
  model.value = props.multiple ? next : (next[0] ?? '');
}

function goTo(index: number) {
  if (index < 0 || index >= props.items.length) return;
  // In single mode the selection follows the focus.
  if (props.multiple) active.value = index;
  else choose(index);
  document.getElementById(`${uid}-${index}`)?.scrollIntoView?.({ block: 'nearest' });
}

function onKeydown(event: KeyboardEvent) {
  if (props.disabled) return;
  const { key } = event;
  const items = props.items;
  const command = event.ctrlKey || event.metaKey || event.altKey;
  if (key === 'ArrowDown') goTo(nextEnabled(items, current.value, 1));
  else if (key === 'ArrowUp') goTo(nextEnabled(items, current.value, -1));
  else if (key === 'Home') goTo(nextEnabled(items, -1, 1));
  else if (key === 'End') goTo(nextEnabled(items, items.length, -1));
  else if (key === ' ' || key === 'Enter') choose(current.value);
  else if (props.multiple && key.toLowerCase() === 'a' && (event.ctrlKey || event.metaKey))
    model.value = items.filter((item) => !item.disabled).map((item) => item.value);
  else if (key.length === 1 && !command) goTo(matchOption(items, current.value, key));
  else return;
  event.preventDefault();
}
</script>

<template>
  <div
    role="listbox"
    :class="resolved.class"
    v-bind="resolved.attrs"
    :tabindex="disabled ? undefined : 0"
    :aria-multiselectable="multiple || undefined"
    :aria-disabled="disabled || undefined"
    :aria-activedescendant="disabled || !items[current] ? undefined : `${uid}-${current}`"
    @keydown="onKeydown"
  >
    <div
      v-for="(item, index) in items"
      :id="`${uid}-${index}`"
      :key="item.value"
      class="t-listbox__option"
      role="option"
      :data-value="item.value"
      :data-active="index === current ? '' : undefined"
      :aria-selected="selected.includes(item.value)"
      :aria-disabled="item.disabled || undefined"
      @click="choose(index)"
    >
      <span class="t-listbox__indicator" aria-hidden="true" />
      {{ item.label }}
    </div>
    <template v-if="name">
      <input
        v-for="entry in selected"
        :key="entry"
        type="hidden"
        :name="name"
        :value="entry"
        :disabled="disabled"
      />
    </template>
  </div>
</template>
