<script setup lang="ts">
import { approvalStampVariants } from '@tessen-ui/core/contracts/approval-stamp';
import { computed, ref } from 'vue';

defineOptions({ name: 'TApprovalStamp' });

withDefaults(
  defineProps<{
    /** Title of the document under review. */
    title: string;
    description?: string;
    stampLabel?: string;
    actionLabel?: string;
    resetLabel?: string;
  }>(),
  {
    description: undefined,
    stampLabel: 'Approved',
    actionLabel: 'Approve',
    resetLabel: 'New version',
  },
);
const emit = defineEmits<{ approvedChange: [approved: boolean] }>();

const approved = ref(false);
const resolved = computed(() => approvalStampVariants());

function toggle() {
  approved.value = !approved.value;
  emit('approvedChange', approved.value);
}
</script>

<template>
  <div :class="resolved.class" v-bind="resolved.attrs" :data-approved="approved ? '' : undefined">
    <div class="t-approval-stamp__document">
      <span class="t-approval-stamp__title">{{ title }}</span>
      <span v-if="description" class="t-approval-stamp__description">{{ description }}</span>
      <span class="t-approval-stamp__lines" aria-hidden="true" />
      <span v-if="approved" class="t-approval-stamp__seal" aria-hidden="true">
        <span>✓</span>
        <span>{{ stampLabel }}</span>
      </span>
    </div>
    <button type="button" class="t-button" data-variant="secondary" data-size="sm" @click="toggle">
      {{ approved ? resetLabel : actionLabel }}
    </button>
    <span class="t-visually-hidden" role="status">{{ approved ? stampLabel : '' }}</span>
  </div>
</template>
