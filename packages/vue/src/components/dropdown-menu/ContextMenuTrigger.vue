<script setup lang="ts">
import { useDropdownMenu } from './dropdown-menu.zag.js';

defineOptions({ name: 'TContextMenuTrigger' });
defineSlots<{ default?(): unknown }>();

const { api } = useDropdownMenu();
// The area that opens the menu (right click, long press, or the menu key while it has focus).
// Offer the same actions somewhere visible too: nothing shows that this menu exists.
</script>

<template>
  <div tabindex="0" v-bind="api.getContextTriggerProps()" class="t-context-menu__trigger">
    <slot />
  </div>
</template>
