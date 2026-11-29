<script setup lang="ts">
import { quantityStackVariants } from '@tessen-ui/core/contracts/quantity-stack';
import { formatPrice } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TQuantityStack' });

const props = withDefaults(
  defineProps<{
    /** Name of the product. */
    label: string;
    /** Price of one unit. */
    price: number;
    /** ISO 4217 code. */
    currency?: string;
    locale?: string;
    max?: number;
    summaryLabel?: string;
    orderLabel?: string;
    addLabel?: string;
    removeLabel?: string;
  }>(),
  {
    currency: 'EUR',
    locale: undefined,
    max: 6,
    summaryLabel: 'Summary',
    orderLabel: 'Order',
    addLabel: 'Add one',
    removeLabel: 'Remove one',
  },
);
const emit = defineEmits<{ quantityChange: [quantity: number]; order: [quantity: number] }>();

const quantity = ref(1);
const open = ref(false);
const money = (value: number) => formatPrice(value, props.currency, props.locale);
const resolved = computed(() => quantityStackVariants());

function change(next: number) {
  quantity.value = next;
  emit('quantityChange', next);
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" :data-open="open ? '' : undefined">
    <div class="t-quantity-stack__product">
      <span class="t-quantity-stack__pile" aria-hidden="true">
        <span
          v-for="index in quantity"
          :key="index"
          class="t-quantity-stack__unit"
          :style="{ '--_i': index - 1 }"
        />
      </span>
      <span class="t-quantity-stack__about">
        <span class="t-quantity-stack__name">{{ label }}</span>
        <span>{{ money(price) }}</span>
        <span class="t-quantity-stack__counter">
          <button
            type="button"
            class="t-quantity-stack__step t-quantity-stack__remove"
            :aria-label="removeLabel"
            :disabled="quantity <= 1"
            @click="change(quantity - 1)"
          >
            −
          </button>
          <output aria-live="polite">{{ quantity }}</output>
          <button
            type="button"
            class="t-quantity-stack__step t-quantity-stack__add"
            :aria-label="addLabel"
            :disabled="quantity >= max"
            @click="change(quantity + 1)"
          >
            +
          </button>
        </span>
      </span>
    </div>
    <div class="t-quantity-stack__fold" :inert="!open">
      <div class="t-quantity-stack__summary">
        <span class="t-quantity-stack__total">
          <span>{{ quantity }} × {{ label }}</span>
          <strong>{{ money(price * quantity) }}</strong>
        </span>
        <button
          type="button"
          class="t-button t-quantity-stack__order"
          data-variant="primary"
          data-size="sm"
          @click="emit('order', quantity)"
        >
          {{ orderLabel }}
        </button>
      </div>
    </div>
    <button
      type="button"
      class="t-button t-quantity-stack__toggle"
      data-variant="ghost"
      data-size="sm"
      :aria-expanded="open"
      @click="open = !open"
    >
      {{ summaryLabel }} · {{ money(price * quantity) }}
    </button>
  </div>
</template>
