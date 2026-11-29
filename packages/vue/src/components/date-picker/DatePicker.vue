<script setup lang="ts">
import { dateText, parseIsoDate } from '@tessen-ui/core/contracts/calendar';
import { datePickerVariants } from '@tessen-ui/core/contracts/date-picker';
import { computed, nextTick, ref, useId, useTemplateRef } from 'vue';
import { useDismiss } from '../../internal/use-dismiss.js';
import { useFloat } from '../../internal/use-float.js';
import { TCalendar } from '../calendar/index.js';

defineOptions({ name: 'TDatePicker' });

const props = withDefaults(
  defineProps<{
    label: string;
    /** Initial ISO date when `v-model` is not used. */
    defaultValue?: string;
    min?: string;
    max?: string;
    locale?: string;
    /** 0 is Sunday, 1 is Monday. */
    weekStartsOn?: number;
    placeholder?: string;
    /** Name of the hidden input that carries the ISO date in a form. */
    name?: string;
    size?: 'md' | 'sm' | 'lg';
    invalid?: boolean;
    disabled?: boolean;
    previousLabel?: string;
    nextLabel?: string;
  }>(),
  {
    defaultValue: '',
    min: undefined,
    max: undefined,
    locale: 'en-US',
    weekStartsOn: 1,
    placeholder: 'Select a date',
    name: undefined,
    size: undefined,
    previousLabel: undefined,
    nextLabel: undefined,
  },
);
/** ISO date (`yyyy-mm-dd`); empty for none. */
const model = defineModel<string>();

const uid = useId();
const open = ref(false);
const root = useTemplateRef<HTMLElement>('root');
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const current = computed(() => model.value ?? props.defaultValue);
const resolved = computed(() => datePickerVariants({ size: props.size, invalid: props.invalid }));
const text = computed(() =>
  parseIsoDate(current.value) ? dateText(current.value, props.locale) : '',
);

useDismiss(root, open, () => (open.value = false));
useFloat(trigger, useTemplateRef<HTMLElement>('panel'), open);

async function toggle() {
  open.value = !open.value;
  if (!open.value) return;
  await nextTick();
  root.value?.querySelector<HTMLElement>('.t-calendar__day[tabindex="0"]')?.focus();
}
function close() {
  open.value = false;
  trigger.value?.focus();
}
function onEscape(event: KeyboardEvent) {
  if (!open.value) return;
  event.preventDefault();
  event.stopPropagation();
  close();
}
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs" @keydown.esc="onEscape">
    <span :id="`${uid}-label`" class="t-date-picker__label">{{ label }}</span>
    <button
      :id="`${uid}-trigger`"
      ref="trigger"
      type="button"
      class="t-date-picker__trigger"
      aria-haspopup="dialog"
      :aria-expanded="open"
      :aria-controls="open ? `${uid}-panel` : undefined"
      :aria-labelledby="`${uid}-label ${uid}-trigger`"
      :data-invalid="invalid ? '' : undefined"
      :disabled="disabled"
      @click="toggle"
    >
      <span class="t-date-picker__value" :data-placeholder="text ? undefined : ''">
        {{ text || placeholder }}
      </span>
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M3 4h10v9H3zM3 7h10M6 2.5v3M10 2.5v3" />
      </svg>
    </button>
    <div
      v-if="open"
      :id="`${uid}-panel`"
      ref="panel"
      class="t-date-picker__panel"
      role="dialog"
      :aria-labelledby="`${uid}-label`"
    >
      <TCalendar
        :model-value="current"
        :min="min"
        :max="max"
        :locale="locale"
        :week-starts-on="weekStartsOn"
        :previous-label="previousLabel"
        :next-label="nextLabel"
        @update:model-value="model = $event"
        @date-select="close"
      />
    </div>
    <input v-if="name" type="hidden" :name="name" :value="current" :disabled="disabled" />
  </div>
</template>
