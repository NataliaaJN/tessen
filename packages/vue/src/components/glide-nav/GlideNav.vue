<script setup lang="ts">
import { glideNavVariants } from '@tessen-ui/core/contracts/glide-nav';
import type { MotionItem } from '@tessen-ui/core/motion';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';

defineOptions({ name: 'TGlideNav' });

const props = defineProps<{
  items: MotionItem[];
  /** Initial value when `v-model` is not used. */
  defaultValue?: string;
}>();
const model = defineModel<string>();

const list = useTemplateRef<HTMLElement>('list');
const current = computed(() => model.value ?? props.defaultValue ?? props.items[0]?.value);
const clip = ref<string>();
const instant = ref(false);
const resolved = computed(() => glideNavVariants());

function measure() {
  const box = list.value;
  const item = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
  if (!box || !item) return;
  const right = box.offsetWidth - item.offsetLeft + box.offsetLeft - item.offsetWidth;
  clip.value = `inset(0 ${right}px 0 ${item.offsetLeft - box.offsetLeft}px round calc(var(--_radius) - 0.25rem))`;
}
let observer: ResizeObserver | undefined;
onMounted(() => {
  measure();
  if (typeof ResizeObserver !== 'function' || !list.value) return;
  observer = new ResizeObserver(measure);
  observer.observe(list.value);
});
watch([current, () => props.items], measure, { flush: 'post' });
onBeforeUnmount(() => observer?.disconnect());

function choose(value: string, event: MouseEvent) {
  // Keyboard choices happen often and in a row: they move without animation.
  instant.value = event.detail === 0;
  model.value = value;
}
</script>

<template>
  <div
    :class="resolved.class"
    v-bind="resolved.attrs"
    role="group"
    :data-ready="clip ? '' : undefined"
    :data-instant="instant ? '' : undefined"
  >
    <div ref="list" class="t-glide-nav__list">
      <button
        v-for="item in items"
        :key="item.value"
        type="button"
        class="t-glide-nav__item"
        :aria-pressed="current === item.value"
        @click="choose(item.value, $event)"
      >
        {{ item.label }}
      </button>
    </div>
    <div class="t-glide-nav__overlay" aria-hidden="true" :style="{ clipPath: clip }">
      <span v-for="item in items" :key="item.value" class="t-glide-nav__item">{{
        item.label
      }}</span>
    </div>
  </div>
</template>
