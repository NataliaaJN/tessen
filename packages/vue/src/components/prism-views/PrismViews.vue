<script setup lang="ts">
import { prismViewsVariants } from '@tessen-ui/core/contracts/prism-views';
import { shortestTurn, type StatItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TPrismViews' });

const props = withDefaults(
  defineProps<{
    items: StatItem[];
    /** Accessible name of the view buttons. */
    label?: string;
  }>(),
  { label: 'Views' },
);
const emit = defineEmits<{ valueChange: [value: string] }>();

const active = ref(0);
const turn = ref(0);
const sides = computed(() => Math.max(props.items.length, 3));
const step = computed(() => 360 / sides.value);
const resolved = computed(() => prismViewsVariants());

function show(index: number) {
  const item = props.items[index];
  if (index === active.value || !item) return;
  turn.value = shortestTurn(turn.value, -index * step.value);
  active.value = index;
  emit('valueChange', item.value);
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    :style="{ '--_depth': 0.5 / Math.tan(Math.PI / sides) }"
  >
    <div class="t-prism-views__stage">
      <div class="t-prism-views__prism" :style="{ '--_turn': `${turn}deg` }">
        <div
          v-for="(item, index) in items"
          :key="item.value"
          class="t-prism-views__face"
          :aria-hidden="index === active ? undefined : true"
          :style="{ '--_angle': `${index * step}deg` }"
        >
          <span class="t-prism-views__title">{{ item.title }}</span>
          <span v-if="item.stat" class="t-prism-views__stat">{{ item.stat }}</span>
          <span v-if="item.description" class="t-prism-views__description">{{
            item.description
          }}</span>
        </div>
      </div>
    </div>
    <div class="t-prism-views__tabs" role="group" :aria-label="label">
      <button
        v-for="(item, index) in items"
        :key="item.value"
        type="button"
        class="t-prism-views__tab"
        :aria-pressed="index === active"
        @click="show(index)"
      >
        {{ item.title }}
      </button>
    </div>
  </div>
</template>
