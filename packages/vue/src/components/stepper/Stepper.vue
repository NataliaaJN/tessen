<script setup lang="ts">
import { stepState, stepperVariants, type StepperStep } from '@tessen-ui/core/contracts/stepper';
import { computed } from 'vue';

defineOptions({ name: 'TStepper' });

const props = withDefaults(
  defineProps<{
    steps: readonly StepperStep[];
    /** Index (from 0) of the active step. `steps.length` marks all of them complete. */
    current?: number;
    orientation?: 'horizontal' | 'vertical';
    /** Read by screen readers on finished steps. */
    completedLabel?: string;
  }>(),
  { current: 0, orientation: undefined, completedLabel: 'Completed' },
);

const resolved = computed(() => stepperVariants({ orientation: props.orientation }));
</script>

<template>
  <ol :class="resolved.class" v-bind="resolved.attrs">
    <li
      v-for="(step, index) in steps"
      :key="index"
      class="t-stepper__step"
      :data-state="stepState(index, current)"
      :aria-current="index === current ? 'step' : undefined"
    >
      <span class="t-stepper__marker" aria-hidden="true">
        <svg v-if="index < current" viewBox="0 0 16 16" focusable="false">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
        <template v-else>{{ index + 1 }}</template>
      </span>
      <span class="t-stepper__text">
        <span class="t-stepper__title">{{ step.title }}</span>
        <span v-if="step.description" class="t-stepper__description">{{ step.description }}</span>
        <span v-if="index < current" class="t-stepper__status">{{ completedLabel }}</span>
      </span>
    </li>
  </ol>
</template>
