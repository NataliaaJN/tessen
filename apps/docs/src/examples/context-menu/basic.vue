<script setup lang="ts">
import {
  TContextMenu,
  TContextMenuContent,
  TContextMenuItem,
  TContextMenuSeparator,
  TContextMenuTrigger,
} from '@tessen-ui/vue';
import { ref } from 'vue';

const last = ref('nothing yet');
</script>

<template>
<TContextMenu @select="last = $event">
  <TContextMenuTrigger style="padding: 2rem; border: 1px dashed">
    Right click here. Last action: {{ last }}
  </TContextMenuTrigger>
  <TContextMenuContent>
    <TContextMenuItem value="rename">Rename</TContextMenuItem>
    <TContextMenuItem value="duplicate">Duplicate</TContextMenuItem>
    <TContextMenuSeparator />
    <TContextMenuItem value="delete">Delete</TContextMenuItem>
  </TContextMenuContent>
</TContextMenu>
</template>
