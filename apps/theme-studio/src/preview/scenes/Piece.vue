<script setup lang="ts">
/** One gallery card, laid out like the component catalog of the documentation. */
defineProps<{ category: string; name: string; description: string }>();
</script>

<template>
  <article class="piece">
    <p class="piece__category">{{ category }}</p>
    <div class="piece__stage"><slot /></div>
    <h2 class="piece__name">{{ name }}</h2>
    <p class="piece__description">{{ description }}</p>
  </article>
</template>
