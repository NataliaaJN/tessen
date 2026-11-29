<script setup lang="ts">
import {
  otpClean,
  otpErase,
  otpInputVariants,
  otpWrite,
  type OtpType,
} from '@tessen-ui/core/contracts/otp-input';
import { computed, useTemplateRef } from 'vue';
import { useControlState } from '../../internal/field-context.js';

defineOptions({ name: 'TOtpInput' });

const props = withDefaults(
  defineProps<{
    /** Initial value when `v-model` is not used. */
    defaultValue?: string;
    length?: number;
    type?: OtpType;
    /** `name` of the hidden input that carries the code in a form. */
    name?: string;
    size?: 'md' | 'sm' | 'lg';
    mask?: boolean;
    invalid?: boolean;
    disabled?: boolean;
    id?: string;
    /** Accessible name of each box. `{index}` and `{length}` are replaced. */
    boxLabel?: string;
  }>(),
  {
    defaultValue: undefined,
    length: 6,
    type: 'numeric',
    name: undefined,
    size: undefined,
    id: undefined,
    boxLabel: 'Character {index} of {length}',
  },
);
const model = defineModel<string>();
/** `complete` runs when every box is filled. */
const emit = defineEmits<{ complete: [value: string] }>();

const state = useControlState(props);
const current = computed(() => model.value ?? props.defaultValue ?? '');
const resolved = computed(() =>
  otpInputVariants({ size: props.size, invalid: state.invalid.value }),
);
const root = useTemplateRef<HTMLElement>('root');

const focusBox = (index: number) =>
  root.value?.querySelectorAll<HTMLInputElement>('.t-otp__box')[index]?.focus();

function apply(next: { value: string; focus: number }) {
  if (next.value !== current.value) {
    model.value = next.value;
    if (next.value.length === props.length) emit('complete', next.value);
  }
  focusBox(next.focus);
}

function onInput(index: number, event: Event) {
  const box = event.target as HTMLInputElement;
  const raw = box.value;
  let typed = otpClean(raw, props.type);
  // A box that already had a character receives old + new: keep only the new one.
  const old = current.value[index];
  if (old && typed.length > 1) typed = typed.replace(old, '');
  // The box shows the value, never what was typed.
  box.value = typed ? typed.charAt(0) : (old ?? '');
  if (typed) apply(otpWrite(current.value, index, typed, props.length));
  else if (raw === '') {
    box.value = '';
    apply(otpErase(current.value, index));
  }
}

function onKeydown(index: number, event: KeyboardEvent) {
  if (event.key === 'Backspace') apply(otpErase(current.value, index));
  else if (event.key === 'ArrowLeft') focusBox(index - 1);
  else if (event.key === 'ArrowRight') focusBox(index + 1);
  else return;
  event.preventDefault();
}

function onPaste(index: number, event: ClipboardEvent) {
  event.preventDefault();
  const text = otpClean(event.clipboardData?.getData('text') ?? '', props.type);
  if (text) apply(otpWrite(current.value, index, text, props.length));
}
const select = (event: Event) => (event.target as HTMLInputElement).select();
</script>

<template>
  <div ref="root" role="group" :class="resolved.class" v-bind="resolved.attrs" :id="state.id.value">
    <input
      v-for="(_, index) in length"
      :key="index"
      class="t-otp__box"
      :type="mask ? 'password' : 'text'"
      :inputmode="type === 'numeric' ? 'numeric' : 'text'"
      :autocomplete="index === 0 ? 'one-time-code' : 'off'"
      :aria-label="
        boxLabel.replace('{index}', String(index + 1)).replace('{length}', String(length))
      "
      :aria-invalid="state.invalid.value || undefined"
      :aria-describedby="state.describedBy.value"
      :disabled="state.disabled.value"
      :value="current[index] ?? ''"
      @focus="select"
      @input="onInput(index, $event)"
      @keydown="onKeydown(index, $event)"
      @paste="onPaste(index, $event)"
    />
    <input
      v-if="name"
      type="hidden"
      :name="name"
      :value="current"
      :disabled="state.disabled.value"
    />
  </div>
</template>
