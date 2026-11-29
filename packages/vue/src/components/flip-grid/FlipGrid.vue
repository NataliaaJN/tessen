<script setup lang="ts">
import { flipGridVariants } from '@tessen-ui/core/contracts/flip-grid';
import { motionAllowed, type GridItem } from '@tessen-ui/core/motion';
import { computed, nextTick, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TFlipGrid' });

const props = withDefaults(
  defineProps<{
    items: GridItem[];
    /** Name of the filter that shows everything. */
    allLabel?: string;
  }>(),
  { allLabel: 'All' },
);

const list = useTemplateRef<HTMLElement>('list');
const filter = ref<string>();
const groups = computed(() => [...new Set(props.items.map((item) => item.group))]);
const shown = computed(() =>
  props.items.filter((item) => !filter.value || item.group === filter.value),
);
const resolved = computed(() => flipGridVariants());

const cells = () => [...(list.value?.children ?? [])] as HTMLElement[];

/** Filters, then plays each piece from where it was; new ones fade in (FLIP). */
async function choose(group: string | undefined) {
  const before = new Map(
    cells().map((cell) => [cell.dataset['value'], { x: cell.offsetLeft, y: cell.offsetTop }]),
  );
  filter.value = group;
  await nextTick();
  for (const cell of cells()) {
    if (typeof cell.animate !== 'function' || !motionAllowed(cell)) continue;
    const from = before.get(cell.dataset['value']);
    const frames = from
      ? [
          { translate: `${from.x - cell.offsetLeft}px ${from.y - cell.offsetTop}px` },
          { translate: '0 0' },
        ]
      : [
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1 },
        ];
    cell.animate(frames, { duration: 320, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }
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
    <ul ref="list" class="t-flip-grid__list">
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
</template>
