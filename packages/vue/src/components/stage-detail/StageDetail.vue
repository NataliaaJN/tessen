<script setup lang="ts">
import { stageDetailVariants } from '@tessen-ui/core/contracts/stage-detail';
import { expandFrames, motionAllowed, type GalleryItem } from '@tessen-ui/core/motion';
import { computed, nextTick, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TStageDetail' });

const props = withDefaults(defineProps<{ items: GalleryItem[]; closeLabel?: string }>(), {
  closeLabel: 'Back',
});

const root = useTemplateRef<HTMLElement>('root');
const detail = useTemplateRef<HTMLElement>('detail');
const open = ref<number>();
const item = computed(() => (open.value === undefined ? undefined : props.items[open.value]));
const resolved = computed(() => stageDetailVariants());
let origin: HTMLElement | undefined;

async function show(index: number, event: Event) {
  origin = event.currentTarget as HTMLElement;
  open.value = index;
  await nextTick();
  const panel = detail.value;
  panel?.querySelector('button')?.focus({ preventScroll: true });
  if (!root.value || !panel || !panel.animate || !motionAllowed(panel)) return;
  panel.animate(expandFrames(root.value.getBoundingClientRect(), origin.getBoundingClientRect()), {
    duration: 550,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
  });
}

async function close() {
  if (open.value === undefined) return;
  open.value = undefined;
  await nextTick();
  origin?.focus();
}
</script>

<template>
  <div
    ref="root"
    :class="resolved.class"
    v-bind="resolved.attrs"
    :data-focused="item ? '' : undefined"
    @keydown.esc="close"
  >
    <ul class="t-stage-detail__shelf" :inert="item !== undefined">
      <li v-for="(entry, index) in items" :key="entry.value">
        <button
          type="button"
          class="t-stage-detail__card"
          :aria-expanded="open === index"
          :style="{ '--_i': index }"
          @click="show(index, $event)"
        >
          <span class="t-stage-detail__art" aria-hidden="true">{{ entry.icon }}</span>
          <span>{{ entry.title }}</span>
        </button>
      </li>
    </ul>
    <div
      v-if="item"
      ref="detail"
      class="t-stage-detail__detail"
      role="group"
      :aria-label="item.title"
    >
      <span class="t-stage-detail__big" aria-hidden="true">{{ item.icon }}</span>
      <span class="t-stage-detail__title">{{ item.title }}</span>
      <p v-if="item.description" class="t-stage-detail__description">{{ item.description }}</p>
      <button
        type="button"
        class="t-button t-stage-detail__close"
        data-variant="ghost"
        data-size="sm"
        @click="close"
      >
        {{ closeLabel }}
      </button>
    </div>
  </div>
</template>
