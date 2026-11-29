import { onBeforeUnmount, watch, type Ref } from 'vue';

/** Closes a non-modal panel when the pointer or the focus moves outside `root`. */
export function useDismiss(
  root: Readonly<Ref<HTMLElement | null>>,
  open: Ref<boolean>,
  close: () => void,
) {
  const outside = (event: Event) => {
    if (!root.value?.contains(event.target as Node)) close();
  };
  const listen = (on: boolean) => {
    const method = on ? 'addEventListener' : 'removeEventListener';
    document[method]('pointerdown', outside);
    document[method]('focusin', outside);
  };
  // `open` starts false, so nothing touches `document` during server rendering.
  watch(open, listen);
  onBeforeUnmount(() => {
    if (open.value) listen(false);
  });
}
