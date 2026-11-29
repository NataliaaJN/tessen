<script setup lang="ts">
import { tideMenuVariants } from '@tessen-ui/core/contracts/tide-menu';
import type { GalleryItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TTideMenu' });

const props = withDefaults(
  defineProps<{
    /** The tools; `title` names each one and `description` explains it below. */
    items: GalleryItem[];
    /** Accessible name of the tools. */
    label?: string;
  }>(),
  { label: 'Tools' },
);
const emit = defineEmits<{ valueChange: [value: string] }>();

const active = ref(0);
const item = computed(() => props.items[active.value]);
const resolved = computed(() => tideMenuVariants());

function choose(index: number, value: string) {
  active.value = index;
  emit('valueChange', value);
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    :style="{ '--_count': items.length, '--_active': active }"
  >
    <div class="t-tide-menu__tools" role="group" :aria-label="label">
      <!-- A new key restarts the swell on every change. -->
      <span class="t-tide-menu__tide" aria-hidden="true">
        <span :key="active" class="t-tide-menu__swell" />
      </span>
      <button
        v-for="(entry, index) in items"
        :key="entry.value"
        type="button"
        class="t-tide-menu__tool"
        :aria-label="entry.title"
        :aria-pressed="index === active"
        @click="choose(index, entry.value)"
      >
        <span aria-hidden="true">{{ entry.icon ?? entry.title.charAt(0) }}</span>
      </button>
    </div>
    <div v-if="item" class="t-tide-menu__context" aria-live="polite">
      <span :key="item.value" class="t-tide-menu__text">
        <span class="t-tide-menu__title">{{ item.title }}</span>
        <span v-if="item.description">{{ item.description }}</span>
      </span>
    </div>
  </div>
</template>
