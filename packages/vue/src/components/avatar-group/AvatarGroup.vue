<script setup lang="ts">
import {
  avatarGroupVariants,
  avatarOverflow,
  type AvatarGroupItem,
} from '@tessen-ui/core/contracts/avatar-group';
import { computed } from 'vue';
import { TAvatar } from '../avatar/index.js';

defineOptions({ name: 'TAvatarGroup' });

const props = withDefaults(
  defineProps<{
    items: readonly AvatarGroupItem[];
    /** Avatars shown before the rest is summed up in "+n". */
    max?: number;
    size?: 'md' | 'xs' | 'sm' | 'lg' | 'xl';
    /** Accessible name of "+n". `{count}` is replaced. */
    moreLabel?: string;
  }>(),
  { max: undefined, size: undefined, moreLabel: '{count} more' },
);

const resolved = computed(() => avatarGroupVariants({ size: props.size }));
const overflow = computed(() => avatarOverflow(props.items.length, props.max));
</script>

<template>
  <div role="group" :class="resolved.class" v-bind="resolved.attrs">
    <TAvatar
      v-for="(item, index) in items.slice(0, overflow.shown)"
      :key="index"
      :name="item.name"
      :src="item.src"
      :size="size"
    />
    <span
      v-if="overflow.hidden > 0"
      class="t-avatar-group__more"
      role="img"
      :aria-label="moreLabel.replace('{count}', String(overflow.hidden))"
    >
      +{{ overflow.hidden }}
    </span>
  </div>
</template>
