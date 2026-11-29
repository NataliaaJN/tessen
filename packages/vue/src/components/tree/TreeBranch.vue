<script setup lang="ts">
import type { TreeNode } from '@tessen-ui/core/contracts/tree';

// One level of a TTree. Not exported: it only makes sense inside it.
defineOptions({ name: 'TTreeBranch' });

defineProps<{
  nodes: readonly TreeNode[];
  level: number;
  path: string;
  open: readonly string[];
  selected: string;
  stop: string | undefined;
}>();
defineEmits<{ row: [node: TreeNode]; focused: [value: string] }>();
</script>

<template>
  <li
    v-for="(node, index) in nodes"
    :key="node.value"
    class="t-tree__item"
    role="treeitem"
    :data-value="node.value"
    :aria-labelledby="`${path}-${index}`"
    :aria-level="level"
    :aria-posinset="index + 1"
    :aria-setsize="nodes.length"
    :aria-expanded="node.children?.length ? open.includes(node.value) : undefined"
    :aria-selected="selected === node.value"
    :aria-disabled="node.disabled || undefined"
    :tabindex="stop === node.value ? 0 : -1"
    @focus.self="$emit('focused', node.value)"
  >
    <div class="t-tree__row" :style="{ '--_level': level }" @click="$emit('row', node)">
      <span
        class="t-tree__toggle"
        :data-leaf="node.children?.length ? undefined : ''"
        aria-hidden="true"
      />
      <span :id="`${path}-${index}`" class="t-tree__label">{{ node.label }}</span>
    </div>
    <ul
      v-if="node.children?.length && open.includes(node.value)"
      class="t-tree__group"
      role="group"
    >
      <TTreeBranch
        :nodes="node.children"
        :level="level + 1"
        :path="`${path}-${index}`"
        :open="open"
        :selected="selected"
        :stop="stop"
        @row="$emit('row', $event)"
        @focused="$emit('focused', $event)"
      />
    </ul>
  </li>
</template>
