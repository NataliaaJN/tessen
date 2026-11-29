<script setup lang="ts">
import { drawerVariants } from '@tessen-ui/core/contracts/drawer';
import { computed } from 'vue';
import Portal from '../../internal/Portal.vue';
import { useDialog } from '../../internal/dialog.zag.js';

defineOptions({ name: 'TDrawerContent' });

const props = withDefaults(
  defineProps<{
    /** Edge the panel slides from. `start`/`end` follow the writing direction. */
    side?: 'end' | 'start' | 'bottom';
    size?: 'md' | 'sm' | 'lg';
  }>(),
  { side: undefined, size: undefined },
);
defineSlots<{ default?(): unknown }>();

const { api, presence } = useDialog();
const resolved = computed(() => drawerVariants({ side: props.side, size: props.size }));
const state = computed(() => (api.value.open ? 'open' : 'closed'));
</script>

<template>
  <Portal>
    <div
      v-if="api.open || presence.present"
      :class="resolved.class"
      v-bind="resolved.attrs"
      :data-state="state"
    >
      <div class="t-drawer__backdrop" v-bind="api.getBackdropProps()" />
      <div class="t-drawer__positioner" v-bind="api.getPositionerProps()">
        <div
          class="t-drawer__content"
          :ref="(el) => presence.setNode(el as HTMLElement | null)"
          v-bind="api.getContentProps()"
          :data-state="state"
          :hidden="false"
        >
          <slot />
        </div>
      </div>
    </div>
  </Portal>
</template>
