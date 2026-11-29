<script setup lang="ts">
import { depthTrailVariants } from '@tessen-ui/core/contracts/depth-trail';
import type { GalleryItem } from '@tessen-ui/core/motion';
import { computed, ref } from 'vue';

defineOptions({ name: 'TDepthTrail' });

const props = withDefaults(
  defineProps<{
    /** The levels, from the first to the deepest. */
    items: GalleryItem[];
    backLabel?: string;
    nextLabel?: string;
  }>(),
  { backLabel: 'Back', nextLabel: 'Explore' },
);
const emit = defineEmits<{ valueChange: [value: string] }>();

const level = ref(0);
const resolved = computed(() => depthTrailVariants());

function go(next: number) {
  const item = props.items[next];
  if (!item) return;
  level.value = next;
  emit('valueChange', item.value);
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <ol class="t-depth-trail__stack">
      <li
        v-for="(item, index) in items"
        :key="item.value"
        class="t-depth-trail__level"
        :data-state="index < level ? 'past' : index === level ? 'current' : 'future'"
        :aria-current="index === level ? 'step' : undefined"
        :aria-hidden="index === level ? undefined : true"
        :style="{ '--_distance': Math.max(level - index, 0) }"
        @click="index < level && go(index)"
      >
        <span v-if="item.icon" class="t-depth-trail__icon" aria-hidden="true">{{ item.icon }}</span>
        <span class="t-depth-trail__title">{{ item.title }}</span>
        <span v-if="item.description" class="t-depth-trail__description">{{
          item.description
        }}</span>
      </li>
    </ol>
    <div class="t-depth-trail__controls">
      <button
        type="button"
        class="t-button t-depth-trail__back"
        data-variant="ghost"
        data-size="sm"
        :disabled="level === 0"
        @click="go(level - 1)"
      >
        {{ backLabel }}
      </button>
      <button
        type="button"
        class="t-button t-depth-trail__next"
        data-variant="secondary"
        data-size="sm"
        :disabled="level >= items.length - 1"
        @click="go(level + 1)"
      >
        {{ nextLabel }}
      </button>
    </div>
    <span class="t-visually-hidden" aria-live="polite">{{ items[level]?.title }}</span>
  </div>
</template>
