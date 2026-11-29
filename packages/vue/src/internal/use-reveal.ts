import { motionAllowed } from '@tessen-ui/core/motion';
import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue';

/**
 * `undefined` until mounted (the server renders the content visible), then `hidden` and `shown`
 * as the element enters the viewport. Stays `undefined` without IntersectionObserver or motion.
 */
export function useReveal(element: Ref<HTMLElement | null>, repeat: () => boolean) {
  const state = ref<'hidden' | 'shown'>();
  let observer: IntersectionObserver | undefined;
  onMounted(() => {
    const el = element.value;
    if (!el || typeof IntersectionObserver !== 'function') return;
    if (el.closest('[data-tessen-motion="off"]')) return;
    state.value = 'hidden';
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          state.value = 'shown';
          if (!repeat()) observer?.disconnect();
        } else if (repeat() && motionAllowed(el)) state.value = 'hidden';
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
  });
  onBeforeUnmount(() => observer?.disconnect());
  return state;
}
