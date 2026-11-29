<script setup lang="ts">
import type { ListboxItem } from '@tessen-ui/core/contracts/listbox';
import { multiSelectText, multiSelectVariants } from '@tessen-ui/core/contracts/multi-select';
import { computed, nextTick, ref, useId, useTemplateRef } from 'vue';
import { useDismiss } from '../../internal/use-dismiss.js';
import { useFloat } from '../../internal/use-float.js';
import { TListbox } from '../listbox/index.js';

defineOptions({ name: 'TMultiSelect' });

const props = withDefaults(
  defineProps<{
    items: readonly ListboxItem[];
    label: string;
    /** Initial value when `v-model` is not used. */
    defaultValue?: string[];
    placeholder?: string;
    /** Above this many choices the button shows `countLabel` instead of the labels. */
    maxLabels?: number;
    /** `{count}` is replaced. */
    countLabel?: string;
    /** Name of the hidden inputs that carry the selection in a form. */
    name?: string;
    size?: 'md' | 'sm' | 'lg';
    invalid?: boolean;
    disabled?: boolean;
  }>(),
  {
    defaultValue: () => [],
    placeholder: 'Select options',
    maxLabels: 3,
    countLabel: '{count} selected',
    name: undefined,
    size: undefined,
  },
);
const model = defineModel<string[]>();

const uid = useId();
const open = ref(false);
const root = useTemplateRef<HTMLElement>('root');
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const selected = computed(() => model.value ?? props.defaultValue);
const resolved = computed(() => multiSelectVariants({ size: props.size, invalid: props.invalid }));
const text = computed(() =>
  multiSelectText(props.items, selected.value, props.maxLabels, props.countLabel),
);

useDismiss(root, open, () => (open.value = false));
useFloat(trigger, useTemplateRef<HTMLElement>('panel'), open, true);

async function toggle() {
  open.value = !open.value;
  if (!open.value) return;
  await nextTick();
  root.value?.querySelector<HTMLElement>('[role="listbox"]')?.focus();
}
function onEscape(event: KeyboardEvent) {
  if (!open.value) return;
  event.preventDefault();
  event.stopPropagation();
  open.value = false;
  trigger.value?.focus();
}
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs" @keydown.esc="onEscape">
    <span :id="`${uid}-label`" class="t-multi-select__label">{{ label }}</span>
    <button
      :id="`${uid}-trigger`"
      ref="trigger"
      type="button"
      class="t-multi-select__trigger"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-controls="open ? `${uid}-list` : undefined"
      :aria-labelledby="`${uid}-label ${uid}-trigger`"
      :data-invalid="invalid ? '' : undefined"
      :disabled="disabled"
      @click="toggle"
    >
      <span class="t-multi-select__value" :data-placeholder="text ? undefined : ''">
        {{ text || placeholder }}
      </span>
      <span class="t-multi-select__chevron" aria-hidden="true" />
    </button>
    <div v-if="open" ref="panel" class="t-multi-select__panel">
      <TListbox
        :id="`${uid}-list`"
        multiple
        :items="items"
        :model-value="selected"
        :size="size"
        :aria-labelledby="`${uid}-label`"
        @update:model-value="model = $event as string[]"
      />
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
