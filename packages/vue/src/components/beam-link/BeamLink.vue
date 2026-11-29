<script setup lang="ts">
import { beamLinkVariants } from '@tessen-ui/core/contracts/beam-link';
import { beamPath, BEAM_ROW, type MotionItem } from '@tessen-ui/core/motion';
import { computed } from 'vue';

defineOptions({ name: 'TBeamLink' });

defineProps<{
  /** The sources, each linked to the hub. */
  items: MotionItem[];
  /** Name of what they connect to. */
  hub: string;
}>();

const resolved = computed(() => beamLinkVariants());
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <ul class="t-beam-link__list">
      <li v-for="item in items" :key="item.value" class="t-beam-link__item">
        <span v-if="item.icon" aria-hidden="true">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </li>
    </ul>
    <svg
      class="t-beam-link__wires"
      :viewBox="`0 0 100 ${items.length * BEAM_ROW}`"
      :style="{ '--_rows': items.length }"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g v-for="(item, index) in items" :key="item.value" :style="{ '--_i': index }">
        <path class="t-beam-link__wire" :d="beamPath(index, items.length)" />
        <path class="t-beam-link__beam" :d="beamPath(index, items.length)" pathLength="100" />
      </g>
    </svg>
    <span class="t-beam-link__hub">{{ hub }}</span>
  </div>
</template>
