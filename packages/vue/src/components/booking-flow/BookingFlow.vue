<script setup lang="ts">
import { bookingFlowVariants } from '@tessen-ui/core/contracts/booking-flow';
import type { BookingDay } from '@tessen-ui/core/motion';
import { computed, nextTick, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TBookingFlow' });

const props = withDefaults(
  defineProps<{
    days: BookingDay[];
    confirmLabel?: string;
    confirmedLabel?: string;
    changeLabel?: string;
  }>(),
  { confirmLabel: 'Confirm', confirmedLabel: 'Booked', changeLabel: 'Change' },
);
const emit = defineEmits<{ confirm: [choice: { day: string; time: string }] }>();

const root = useTemplateRef<HTMLElement>('root');
const dayValue = ref<string>();
const time = ref<string>();
const booked = ref(false);
const day = computed(
  () => props.days.find((entry) => entry.value === dayValue.value) ?? props.days[0],
);
const resolved = computed(() => bookingFlowVariants());

// The button that had the focus leaves with its view: hand it to the new one.
async function refocus(selector: string) {
  await nextTick();
  root.value?.querySelector<HTMLElement>(selector)?.focus();
}

function pick(value: string) {
  dayValue.value = value;
  time.value = undefined;
}

function confirm() {
  if (!day.value || !time.value) return;
  booked.value = true;
  emit('confirm', { day: day.value.value, time: time.value });
  void refocus('.t-booking-flow__change');
}

function change() {
  booked.value = false;
  void refocus('.t-booking-flow__day[aria-pressed="true"]');
}
</script>

<template>
  <div
    ref="root"
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-booked="booked ? '' : undefined"
  >
    <div v-if="booked && day" class="t-booking-flow__receipt">
      <span class="t-booking-flow__check" aria-hidden="true">✓</span>
      <span role="status">{{ confirmedLabel }}: {{ day.weekday }} {{ day.label }}, {{ time }}</span>
      <button
        type="button"
        class="t-button t-booking-flow__change"
        data-variant="ghost"
        data-size="sm"
        @click="change"
      >
        {{ changeLabel }}
      </button>
    </div>
    <template v-else>
      <div class="t-booking-flow__days">
        <button
          v-for="entry in days"
          :key="entry.value"
          type="button"
          class="t-booking-flow__day"
          :aria-pressed="entry.value === day?.value"
          @click="pick(entry.value)"
        >
          <span>{{ entry.weekday }}</span>
          <span class="t-booking-flow__number">{{ entry.label }}</span>
        </button>
      </div>
      <!-- A new key unfolds the hours again for each day. -->
      <div :key="day?.value" class="t-booking-flow__times">
        <button
          v-for="(entry, index) in day?.times"
          :key="entry"
          type="button"
          class="t-booking-flow__time"
          :aria-pressed="time === entry"
          :style="{ '--_i': index }"
          @click="time = entry"
        >
          {{ entry }}
        </button>
      </div>
      <button
        type="button"
        class="t-button t-booking-flow__confirm"
        data-variant="primary"
        data-size="sm"
        :disabled="!time"
        @click="confirm"
      >
        {{ confirmLabel }}
      </button>
    </template>
  </div>
</template>
