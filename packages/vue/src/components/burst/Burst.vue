<script setup lang="ts">
import { burstVariants } from '@tessen-ui/core/contracts/burst';
import { burstParticles, motionAllowed } from '@tessen-ui/core/motion';
import { computed, useTemplateRef } from 'vue';

defineOptions({ name: 'TBurst' });

const props = withDefaults(defineProps<{ count?: number }>(), { count: 10 });
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLElement>('root');
const resolved = computed(() => burstVariants());
const particles = computed(() => burstParticles(props.count));

function fire() {
  const el = root.value;
  if (!el || !motionAllowed(el)) return;
  el.querySelectorAll<HTMLElement>('.t-burst__particle').forEach((dot, index) => {
    const to = particles.value[index];
    if (!to || typeof dot.animate !== 'function') return;
    dot.animate(
      [
        { opacity: 1, translate: '0 0', scale: 1 },
        { opacity: 0, translate: `${to.x}px ${to.y}px`, scale: 0.4 },
      ],
      { duration: 650, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
  });
}
</script>

<template>
  <span ref="root" :class="resolved.class" v-bind="resolved.attrs" @click="fire">
    <slot />
    <span
      v-for="(_, index) in particles"
      :key="index"
      class="t-burst__particle"
      aria-hidden="true"
    />
  </span>
</template>
