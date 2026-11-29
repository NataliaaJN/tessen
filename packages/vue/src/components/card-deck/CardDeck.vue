<script setup lang="ts">
import { cardDeckVariants } from '@tessen-ui/core/contracts/card-deck';
import { deckRelease, motionAllowed, moveItem, type StackItem } from '@tessen-ui/core/motion';
import { computed, nextTick, ref, watch } from 'vue';

defineOptions({ name: 'TCardDeck' });

const props = withDefaults(
  defineProps<{ items: StackItem[]; nextLabel?: string; previousLabel?: string }>(),
  { nextLabel: 'Next', previousLabel: 'Previous' },
);
const emit = defineEmits<{
  /** The card now on top. */
  topChange: [value: string];
}>();

// Card values from the top down. The DOM order never changes: only each card's depth does.
const order = ref<string[]>([]);
watch(
  () => props.items,
  (items) => (order.value = items.map((item) => item.value)),
  { immediate: true },
);
const top = computed(() => props.items.find((item) => item.value === order.value[0]));
const resolved = computed(() => cardDeckVariants());
const depthOf = (value: string) => Math.max(order.value.indexOf(value), 0);

let drag: { id: number; x: number; y: number; at: number } | undefined;

function show(next: string[]) {
  order.value = next;
  if (next[0] !== undefined) emit('topChange', next[0]);
}
const forward = () => show(moveItem(order.value, 0, order.value.length - 1));
const back = () => show(moveItem(order.value, order.value.length - 1, 0));

function settle(card: HTMLElement) {
  drag = undefined;
  delete card.dataset['dragging'];
  card.style.removeProperty('--_x');
  card.style.removeProperty('--_y');
}

/** A dragged card flies a little further, drops behind the pile and slides into the last place. */
async function send(card: HTMLElement, dx: number, dy: number) {
  const from = getComputedStyle(card).translate;
  settle(card);
  forward();
  // The new depth has to be rendered: it is where the last keyframe lands.
  await nextTick();
  if (typeof card.animate !== 'function' || !motionAllowed(card)) return;
  const reach = (card.offsetWidth * 0.9) / (Math.hypot(dx, dy) || 1);
  const above = props.items.length + 1;
  card.animate(
    [
      { translate: from, rotate: '0deg', scale: '1', zIndex: above },
      { translate: `${dx * reach}px ${dy * reach}px`, zIndex: above, offset: 0.4 },
      { zIndex: 0, offset: 0.41 },
      {},
    ],
    { duration: 500, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
  );
}

function down(event: PointerEvent, value: string) {
  if (depthOf(value) !== 0 || event.button !== 0 || drag || props.items.length < 2) return;
  const card = event.currentTarget as HTMLElement;
  card.setPointerCapture?.(event.pointerId);
  card.getAnimations?.().forEach((animation) => animation.cancel());
  card.dataset['dragging'] = '';
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, at: event.timeStamp };
}

function move(event: PointerEvent) {
  if (!drag || drag.id !== event.pointerId) return;
  const card = event.currentTarget as HTMLElement;
  card.style.setProperty('--_x', `${event.clientX - drag.x}px`);
  card.style.setProperty('--_y', `${event.clientY - drag.y}px`);
}

function up(event: PointerEvent) {
  if (!drag || drag.id !== event.pointerId) return;
  const card = event.currentTarget as HTMLElement;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (deckRelease(dx, dy, event.timeStamp - drag.at)) void send(card, dx, dy);
  else settle(card);
}

function cancel(event: PointerEvent) {
  if (drag?.id === event.pointerId) settle(event.currentTarget as HTMLElement);
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs">
    <ul class="t-card-deck__list">
      <li
        v-for="item in items"
        :key="item.value"
        class="t-card-deck__card"
        :data-top="depthOf(item.value) === 0 ? '' : undefined"
        :aria-hidden="depthOf(item.value) === 0 ? undefined : true"
        :style="{ '--_depth': depthOf(item.value), '--_count': items.length }"
        @pointerdown="down($event, item.value)"
        @pointermove="move"
        @pointerup="up"
        @pointercancel="cancel"
      >
        <span class="t-card-deck__title">{{ item.title }}</span>
        <span v-if="item.description" class="t-card-deck__description">{{ item.description }}</span>
      </li>
    </ul>
    <div class="t-card-deck__controls">
      <button
        type="button"
        class="t-button t-card-deck__previous"
        data-variant="ghost"
        data-size="sm"
        @click="back"
      >
        {{ previousLabel }}
      </button>
      <button
        type="button"
        class="t-button t-card-deck__next"
        data-variant="ghost"
        data-size="sm"
        @click="forward"
      >
        {{ nextLabel }}
      </button>
    </div>
    <span class="t-visually-hidden" aria-live="polite">{{ top?.title }}</span>
  </div>
</template>
