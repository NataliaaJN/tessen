<script setup lang="ts">
defineOptions({ name: 'TInputGroupAddon' });
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="t-input-group__addon"><slot /></span>
</template>
