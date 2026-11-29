<script setup lang="ts">
import { treeKey, treeRows, treeVariants, type TreeNode } from '@tessen-ui/core/contracts/tree';
import { computed, ref, useId, useTemplateRef } from 'vue';
import TreeBranch from './TreeBranch.vue';

defineOptions({ name: 'TTree' });

const props = withDefaults(
  defineProps<{
    items: readonly TreeNode[];
    /** Initial selection when `v-model` is not used. */
    defaultValue?: string;
    /** Initially open branches when `v-model:expanded` is not used. */
    defaultExpanded?: string[];
    size?: 'md' | 'sm';
  }>(),
  { defaultValue: '', defaultExpanded: () => [], size: undefined },
);
/** The selected node. */
const model = defineModel<string>();
/** The open branches. */
const expandedModel = defineModel<string[]>('expanded');

const uid = useId();
const root = useTemplateRef<HTMLElement>('root');
const selected = computed(() => model.value ?? props.defaultValue);
const open = computed(() => expandedModel.value ?? props.defaultExpanded);
const focused = ref<string>();
const resolved = computed(() => treeVariants({ size: props.size }));
const rows = computed(() => treeRows(props.items, open.value));
// The single tab stop: the focused row, else the selected one, else the first.
const stop = computed(() =>
  [focused.value, selected.value, rows.value[0]?.value].find((v) =>
    rows.value.some((r) => r.value === v),
  ),
);

const element = (target: string) =>
  Array.from(root.value?.querySelectorAll<HTMLElement>('[role="treeitem"]') ?? []).find(
    (node) => node.dataset['value'] === target,
  );

function toggle(target: string) {
  expandedModel.value = open.value.includes(target)
    ? open.value.filter((v) => v !== target)
    : [...open.value, target];
}

function onKeydown(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const from = (event.target as HTMLElement).dataset['value'];
  const action = from === undefined ? undefined : treeKey(rows.value, from, event.key);
  if (!action) return;
  event.preventDefault();
  if (action.type === 'focus') {
    focused.value = action.value;
    element(action.value)?.focus();
  } else if (action.type === 'expand') expandedModel.value = [...open.value, ...action.values];
  else if (action.type === 'collapse') toggle(action.value);
  else if (!element(action.value)?.hasAttribute('aria-disabled')) model.value = action.value;
}

function onRow(node: TreeNode) {
  element(node.value)?.focus();
  if (node.disabled) return;
  if (node.children?.length) toggle(node.value);
  model.value = node.value;
}
</script>

<template>
  <ul ref="root" role="tree" :class="resolved.class" v-bind="resolved.attrs" @keydown="onKeydown">
    <TreeBranch
      :nodes="items"
      :level="1"
      :path="uid"
      :open="open"
      :selected="selected"
      :stop="stop"
      @row="onRow"
      @focused="focused = $event"
    />
  </ul>
</template>
