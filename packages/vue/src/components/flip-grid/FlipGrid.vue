<script setup lang="ts">
import { flipGridVariants } from '@tessen-ui/core/contracts/flip-grid';
import { flipPlay, flipSnapshot, type GridItem } from '@tessen-ui/core/motion';
import { computed, nextTick, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TFlipGrid' });

const props = withDefaults(
  defineProps<{
    items: GridItem[];
    /** Name of the filter that shows everything. */
    allLabel?: string;
    /** Column counts the person can switch between; the first one starts. Pieces become square. */
    columnOptions?: number[];
    /** Accessible name of the column buttons. */
    columnsLabel?: string;
  }>(),
  { allLabel: 'All', columnOptions: undefined, columnsLabel: 'Columns' },
);

const list = useTemplateRef<HTMLElement>('list');
const filter = ref<string>();
const groups = computed(() => [...new Set(props.items.map((item) => item.group))]);
const shown = computed(() =>
  props.items.filter((item) => !filter.value || item.group === filter.value),
);
const resolved = computed(() => flipGridVariants());

const chosen = ref<number>();
const columns = computed(() => chosen.value ?? props.columnOptions?.[0]);

/** Applies a change, then plays the pieces from where they were. */
async function change(apply: () => void) {
  const element = list.value;
  const before = element && flipSnapshot(element);
  apply();
  await nextTick();
  if (element && before) flipPlay(element, before);
}

function choose(group: string | undefined) {
  if (group !== filter.value) void change(() => (filter.value = group));
}

function setColumns(count: number) {
  if (count !== columns.value) void change(() => (chosen.value = count));
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <div class="t-flip-grid__filters" role="group" :aria-label="allLabel">
      <button
        type="button"
        class="t-flip-grid__filter"
        :aria-pressed="!filter"
        @click="choose(undefined)"
      >
        {{ allLabel }}
      </button>
      <button
        v-for="group in groups"
        :key="group"
        type="button"
        class="t-flip-grid__filter"
        :aria-pressed="filter === group"
        @click="choose(group)"
      >
        {{ group }}
      </button>
    </div>
    <div v-if="columnOptions" class="t-flip-grid__filters" role="group" :aria-label="columnsLabel">
      <button
        v-for="count in columnOptions"
        :key="count"
        type="button"
        class="t-flip-grid__columns"
        :aria-pressed="columns === count"
        @click="setColumns(count)"
      >
        {{ count }}
      </button>
    </div>
    <div class="t-flip-grid__stage">
      <ul
        ref="list"
        class="t-flip-grid__list"
        :data-columns="columns"
        :style="columns ? { '--_columns': columns } : undefined"
      >
        <li
          v-for="item in shown"
          :key="item.value"
          class="t-flip-grid__item"
          :data-value="item.value"
        >
          <span v-if="item.icon" aria-hidden="true">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
