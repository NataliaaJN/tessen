<script setup lang="ts">
import { ratingText, ratingVariants } from '@tessen-ui/core/contracts/rating';
import { computed, useAttrs, useId } from 'vue';

defineOptions({ name: 'TRating', inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** Initial value when `v-model` is not used. */
    defaultValue?: number;
    max?: number;
    /** Shared `name` of the radios (form participation). Generated when omitted. */
    name?: string;
    size?: 'md' | 'sm' | 'lg';
    /** Shows the value without letting anyone change it. */
    readOnly?: boolean;
    disabled?: boolean;
  }>(),
  { defaultValue: undefined, max: 5, name: undefined, size: undefined },
);
const model = defineModel<number>();

const attrs = useAttrs();
const uid = useId();
const resolved = computed(() => ratingVariants({ size: props.size }));
const value = computed(() => model.value ?? props.defaultValue ?? 0);
const stars = computed(() => Array.from({ length: props.max }, (_, i) => i + 1));
const label = computed(() => {
  if (!props.readOnly) return attrs['aria-label'] as string | undefined;
  const text = ratingText(value.value, props.max);
  return attrs['aria-label'] ? `${attrs['aria-label']}: ${text}` : text;
});
</script>

<template>
  <div
    v-bind="{ ...attrs, ...resolved.attrs }"
    :class="[resolved.class, attrs.class]"
    :role="readOnly ? 'img' : 'radiogroup'"
    :aria-label="label"
    :data-readonly="readOnly ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
  >
    <template v-for="star in stars" :key="star">
      <component
        :is="readOnly ? 'span' : 'label'"
        class="t-rating__item"
        :data-filled="star <= value ? '' : undefined"
      >
        <input
          v-if="!readOnly"
          class="t-rating__input"
          type="radio"
          :name="name ?? `t-rating-${uid}`"
          :value="star"
          :checked="star === value"
          :disabled="disabled"
          :aria-label="ratingText(star, max)"
          @change="model = star"
        />
        <svg class="t-rating__star" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L2.9 9.4l6.3-.9z" />
        </svg>
      </component>
    </template>
  </div>
</template>
