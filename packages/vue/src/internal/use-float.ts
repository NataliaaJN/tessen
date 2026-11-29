import { onBeforeUnmount, watch, type Ref } from 'vue';
import { floatPanel } from './float-panel.js';

/** Floats `panel` next to `anchor` while it is open. */
export function useFloat(
  anchor: Readonly<Ref<HTMLElement | null>>,
  panel: Readonly<Ref<HTMLElement | null>>,
  open: Ref<boolean>,
  matchWidth = false,
) {
  let stop = () => {};
  // After the DOM update, so the panel exists. `open` starts false: nothing runs on the server.
  watch(
    open,
    (value) => {
      stop();
      if (value && anchor.value && panel.value)
        stop = floatPanel(anchor.value, panel.value, matchWidth);
    },
    { flush: 'post' },
  );
  onBeforeUnmount(() => stop());
}
