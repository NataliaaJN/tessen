<script setup lang="ts">
import { scrollTopVariants } from '@tessen-ui/core/contracts/scroll-top';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

defineOptions({ name: 'TScrollTop' });

const props = withDefaults(
  defineProps<{
    /** Distance scrolled, in pixels, before the button shows. */
    threshold?: number;
    /** CSS selector of the scrolling element. Omit it to watch the page. */
    target?: string;
    /** Accessible name of the button. */
    label?: string;
    placement?: 'fixed' | 'sticky';
  }>(),
  { threshold: 300, target: undefined, label: 'Back to top', placement: undefined },
);

const visible = ref(false);
const resolved = computed(() => scrollTopVariants({ placement: props.placement }));
let stop = () => {};

function watchScroll() {
  stop();
  const element = props.target ? document.querySelector(props.target) : null;
  if (props.target && !element) return;
  const source: Element | Window = element ?? window;
  const update = () =>
    (visible.value = (element ? element.scrollTop : window.scrollY) >= props.threshold);
  update();
  source.addEventListener('scroll', update, { passive: true });
  stop = () => source.removeEventListener('scroll', update);
}
onMounted(watchScroll);
watch(() => [props.target, props.threshold], watchScroll);
onBeforeUnmount(() => stop());

function goUp() {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const element = props.target ? document.querySelector(props.target) : window;
  element?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" :data-visible="visible ? '' : undefined">
    <button
      v-if="visible"
      type="button"
      class="t-scroll-top__button"
      :aria-label="label"
      @click="goUp"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M8 13V3.5M3.5 8L8 3.5 12.5 8" />
      </svg>
    </button>
  </div>
</template>
