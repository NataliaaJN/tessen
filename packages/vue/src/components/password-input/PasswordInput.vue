<script setup lang="ts">
import { passwordInputVariants } from '@tessen-ui/core/contracts/password-input';
import { computed, ref, useAttrs } from 'vue';
import { useControlState } from '../../internal/field-context.js';

defineOptions({ name: 'TPasswordInput', inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** Initial value when `v-model` is not used. */
    defaultValue?: string;
    size?: 'md' | 'sm' | 'lg';
    invalid?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    id?: string;
    /** Accessible name of the button that shows the text. */
    toggleLabel?: string;
  }>(),
  { defaultValue: undefined, size: undefined, id: undefined, toggleLabel: 'Show password' },
);
const model = defineModel<string>();

const attrs = useAttrs();
const state = useControlState(props);
const visible = ref(false);
const resolved = computed(() =>
  passwordInputVariants({ size: props.size, invalid: state.invalid.value }),
);
const value = computed(() => model.value ?? props.defaultValue ?? '');
// `class` and `style` style the wrapper; everything else is a native attribute of the control.
const controlAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});
const describedBy = computed(
  () => [attrs['aria-describedby'], state.describedBy.value].filter(Boolean).join(' ') || undefined,
);

function onInput(event: Event) {
  model.value = (event.target as HTMLInputElement).value;
}
// Set `autocomplete` to `current-password` or `new-password` so password managers can help.
</script>

<template>
  <div :class="[resolved.class, attrs.class]" :style="attrs.style as never" v-bind="resolved.attrs">
    <input
      autocapitalize="none"
      spellcheck="false"
      v-bind="controlAttrs"
      :id="state.id.value"
      class="t-password-input__control"
      :type="visible ? 'text' : 'password'"
      :value="value"
      :disabled="state.disabled.value"
      :readonly="state.readOnly.value"
      :required="state.required.value"
      :aria-invalid="state.invalid.value || undefined"
      :aria-describedby="describedBy"
      @input="onInput"
    />
    <button
      type="button"
      class="t-password-input__toggle"
      :aria-label="toggleLabel"
      :aria-pressed="visible"
      :disabled="state.disabled.value"
      @click="visible = !visible"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
        <circle cx="12" cy="12" r="3" />
        <path v-if="visible" d="M4 4l16 16" />
      </svg>
    </button>
  </div>
</template>
