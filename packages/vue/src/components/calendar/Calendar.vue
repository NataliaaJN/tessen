<script setup lang="ts">
import {
  addDays,
  addMonths,
  calendarKey,
  calendarVariants,
  clampDate,
  dayLabel,
  isDateOutside,
  monthGrid,
  monthTitle,
  parseIsoDate,
  todayIso,
  weekdayNames,
} from '@tessen-ui/core/contracts/calendar';
import { computed, nextTick, onMounted, ref, useId, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TCalendar' });

const props = withDefaults(
  defineProps<{
    /** Initial ISO date when `v-model` is not used. */
    defaultValue?: string;
    min?: string;
    max?: string;
    /** BCP 47 tag used for month and day names. */
    locale?: string;
    /** 0 is Sunday, 1 is Monday. */
    weekStartsOn?: number;
    size?: 'md' | 'sm';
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
    size: undefined,
    previousLabel: 'Previous month',
    nextLabel: 'Next month',
  },
);
/** ISO date (`yyyy-mm-dd`); empty for none. */
const model = defineModel<string>();
/** `dateSelect` runs every time a day is chosen, also when it was already selected. */
const emit = defineEmits<{ dateSelect: [value: string] }>();

const uid = useId();
const root = useTemplateRef<HTMLElement>('root');
const valid = computed(() => {
  const value = model.value ?? props.defaultValue;
  return parseIsoDate(value) ? value : undefined;
});
const focused = ref(valid.value ?? clampDate(todayIso(), props.min, props.max));
// The value changed from outside: show its month.
watch(valid, (value) => {
  if (value) focused.value = value;
});
// Only known in the browser, so the server and the first client render agree.
const today = ref<string>();
onMounted(() => (today.value = todayIso()));

const resolved = computed(() => calendarVariants({ size: props.size }));
const first = computed(() => `${focused.value.slice(0, 7)}-01`);
const weeks = computed(() => monthGrid(focused.value, props.weekStartsOn));
const weekdays = computed(() => weekdayNames(props.locale, props.weekStartsOn));
const previousOff = computed(
  () => props.disabled || (!!props.min && addDays(first.value, -1) < props.min),
);
const nextOff = computed(
  () => props.disabled || (!!props.max && addMonths(first.value, 1) > props.max),
);

const move = (delta: number) =>
  (focused.value = clampDate(addMonths(focused.value, delta), props.min, props.max));
const off = (day: string) => props.disabled || isDateOutside(day, props.min, props.max);

function choose(day: string) {
  if (off(day)) return;
  focused.value = day;
  model.value = day;
  emit('dateSelect', day);
}

async function onKeydown(event: KeyboardEvent, day: string) {
  const target = calendarKey(event.key, day, props.weekStartsOn, event.shiftKey);
  if (!target) return;
  event.preventDefault();
  focused.value = clampDate(target, props.min, props.max);
  await nextTick();
  root.value?.querySelector<HTMLElement>(`[data-date="${focused.value}"]`)?.focus();
}
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <div class="t-calendar__header">
      <button
        type="button"
        class="t-calendar__nav"
        data-part="previous"
        :aria-label="previousLabel"
        :disabled="previousOff"
        @click="move(-1)"
      >
        <span aria-hidden="true">‹</span>
      </button>
      <div :id="`${uid}-title`" class="t-calendar__title" aria-live="polite">
        {{ monthTitle(focused, locale) }}
      </div>
      <button
        type="button"
        class="t-calendar__nav"
        data-part="next"
        :aria-label="nextLabel"
        :disabled="nextOff"
        @click="move(1)"
      >
        <span aria-hidden="true">›</span>
      </button>
    </div>
    <table class="t-calendar__grid" role="grid" :aria-labelledby="`${uid}-title`">
      <thead>
        <tr>
          <th
            v-for="weekday in weekdays"
            :key="weekday.long"
            class="t-calendar__weekday"
            scope="col"
            :abbr="weekday.long"
          >
            {{ weekday.short }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(week, row) in weeks" :key="row">
          <td v-for="(day, column) in week" :key="day ?? `empty-${column}`">
            <button
              v-if="day"
              type="button"
              class="t-calendar__day"
              :data-date="day"
              :tabindex="day === focused ? 0 : -1"
              :aria-label="dayLabel(day, locale)"
              :aria-pressed="day === valid"
              :aria-current="day === today ? 'date' : undefined"
              :aria-disabled="off(day) || undefined"
              @click="choose(day)"
              @keydown="onKeydown($event, day)"
            >
              {{ Number(day.slice(8)) }}
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
