<script setup lang="ts">
import {
  clampNumber,
  numberInputVariants,
  parseNumber,
  stepNumber,
} from '@tessen-ui/core/contracts/number-input';
import { computed, ref, useAttrs, watch } from 'vue';
import { useControlState } from '../../internal/field-context.js';

defineOptions({ name: 'TNumberInput', inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** Initial value when `v-model` is not used. */
    defaultValue?: number | null;
    min?: number;
    max?: number;
    step?: number;
    size?: 'md' | 'sm' | 'lg';
    invalid?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    id?: string;
    /** Accessible names of the two buttons, for translation. */
    decrementLabel?: string;
    incrementLabel?: string;
  }>(),
  {
    defaultValue: null,
    min: undefined,
    max: undefined,
    step: 1,
    size: undefined,
    id: undefined,
    decrementLabel: 'Decrease',
    incrementLabel: 'Increase',
  },
);
/** `null` is an empty field. */
const model = defineModel<number | null>();

const attrs = useAttrs();
const state = useControlState(props);
const current = computed(() => (model.value === undefined ? props.defaultValue : model.value));
// What is being typed ("1.", "-") until the field is left or stepped.
const draft = ref<string | null>(null);
// A value that does not come from typing replaces the draft.
watch(current, (next) => {
  if (draft.value !== null && parseNumber(draft.value) !== next) draft.value = null;
});

const resolved = computed(() =>
  numberInputVariants({ size: props.size, invalid: state.invalid.value }),
);
const bounds = computed(() => ({ min: props.min, max: props.max }));
const locked = computed(() => state.disabled.value || state.readOnly.value);
// `class` and `style` style the wrapper; everything else is a native attribute of the control.
const controlAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});
const describedBy = computed(
  () => [attrs['aria-describedby'], state.describedBy.value].filter(Boolean).join(' ') || undefined,
);

function commit(next: number | null) {
  draft.value = null;
  if (next !== current.value) model.value = next;
}
function move(direction: 1 | -1, times = 1) {
  if (!locked.value) commit(stepNumber(current.value, direction, props.step * times, bounds.value));
}
const stuck = (direction: 1 | -1) =>
  current.value !== null &&
  stepNumber(current.value, direction, props.step, bounds.value) === current.value;

function onInput(event: Event) {
  const text = (event.target as HTMLInputElement).value;
  draft.value = text;
  const next = parseNumber(text);
  if (next !== undefined && next !== current.value) model.value = next;
}
function onBlur() {
  commit(current.value === null ? null : clampNumber(current.value, bounds.value));
}
function onKeydown(event: KeyboardEvent) {
  const { min, max } = props;
  const actions: Record<string, (() => void) | undefined> = {
    ArrowUp: () => move(1),
    ArrowDown: () => move(-1),
    PageUp: () => move(1, 10),
    PageDown: () => move(-1, 10),
    Home: min === undefined || locked.value ? undefined : () => commit(min),
    End: max === undefined || locked.value ? undefined : () => commit(max),
  };
  const action = actions[event.key];
  if (!action) return;
  event.preventDefault();
  action();
}
const buttons = computed(() => [
  { direction: -1 as const, part: 'decrement', label: props.decrementLabel, path: 'M3.5 8h9' },
  {
    direction: 1 as const,
    part: 'increment',
    label: props.incrementLabel,
    path: 'M8 3.5v9M3.5 8h9',
  },
]);
</script>

<template>
  <div :class="[resolved.class, attrs.class]" :style="attrs.style as never" v-bind="resolved.attrs">
    <input
      v-bind="controlAttrs"
      :id="state.id.value"
      class="t-number-input__control"
      type="text"
      inputmode="decimal"
      role="spinbutton"
      :aria-valuenow="current ?? undefined"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :value="draft ?? (current === null ? '' : String(current))"
      :disabled="state.disabled.value"
      :readonly="state.readOnly.value"
      :required="state.required.value"
      :aria-invalid="state.invalid.value || undefined"
      :aria-describedby="describedBy"
      @input="onInput"
      @blur="onBlur"
      @keydown="onKeydown"
    />
    <!-- After the control in the DOM, placed on both sides of it by CSS (order). -->
    <button
      v-for="button in buttons"
      :key="button.part"
      type="button"
      class="t-number-input__button"
      :data-part="button.part"
      tabindex="-1"
      :aria-label="button.label"
      :disabled="locked || stuck(button.direction)"
      @click="move(button.direction)"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path :d="button.path" />
      </svg>
    </button>
  </div>
</template>
