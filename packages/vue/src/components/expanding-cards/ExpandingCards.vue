<script setup lang="ts">
import { expandingCardsVariants } from '@tessen-ui/core/contracts/expanding-cards';
import { expandFrames, FLIP_EASING, motionAllowed, type StackItem } from '@tessen-ui/core/motion';
import { computed, nextTick, ref, useTemplateRef } from 'vue';

defineOptions({ name: 'TExpandingCards' });

const props = withDefaults(defineProps<{ items: StackItem[]; closeLabel?: string }>(), {
  closeLabel: 'Close',
});

const root = useTemplateRef<HTMLElement>('root');
const detail = useTemplateRef<HTMLElement>('detail');
const open = ref<string>();
const item = computed(() => props.items.find((entry) => entry.value === open.value));
const resolved = computed(() => expandingCardsVariants());
let origin: HTMLElement | undefined;

/** Grows the detail out of its card, or shrinks it back. */
function play(back: boolean) {
  const panel = detail.value;
  if (!root.value || !panel || !origin || typeof panel.animate !== 'function') return;
  if (!motionAllowed(panel)) return;
  const frames = expandFrames(root.value.getBoundingClientRect(), origin.getBoundingClientRect());
  return panel.animate(back ? frames.reverse() : frames, {
    duration: back ? 280 : 400,
    easing: FLIP_EASING,
    fill: back ? 'forwards' : 'none',
  });
}

async function show(value: string, event: Event) {
  origin = event.currentTarget as HTMLElement;
  open.value = value;
  await nextTick();
  detail.value?.querySelector('button')?.focus();
  play(false);
}

async function hide() {
  open.value = undefined;
  await nextTick();
  origin?.focus();
}

function close() {
  const leaving = play(true);
  if (leaving) leaving.onfinish = () => void hide();
  else void hide();
}
</script>

<template>
  <div ref="root" :class="resolved.class" v-bind="resolved.attrs">
    <ul class="t-expanding-cards__list" :inert="item !== undefined">
      <li v-for="entry in items" :key="entry.value">
        <button
          type="button"
          class="t-expanding-cards__card"
          :aria-expanded="open === entry.value"
          @click="show(entry.value, $event)"
        >
          {{ entry.title }}
        </button>
      </li>
    </ul>
    <div
      v-if="item"
      ref="detail"
      class="t-expanding-cards__detail"
      role="group"
      :aria-label="item.title"
      @keydown.esc.stop="close"
    >
      <span class="t-expanding-cards__title">{{ item.title }}</span>
      <p v-if="item.description" class="t-expanding-cards__description">{{ item.description }}</p>
      <button
        type="button"
        class="t-button t-expanding-cards__close"
        data-variant="ghost"
        data-size="sm"
        @click="close"
      >
        {{ closeLabel }}
      </button>
    </div>
  </div>
</template>
