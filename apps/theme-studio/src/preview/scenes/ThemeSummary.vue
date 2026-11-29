<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue';

/** `revision` changes whenever the Studio applies a theme, so the values below are read again. */
const props = defineProps<{ revision: string }>();

const VARIABLES = [
  '--tessen-color-action-primary-default',
  '--tessen-color-surface-canvas',
  '--tessen-color-text-primary',
  '--tessen-radius-base',
  '--tessen-font-family-sans',
];
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const values = ref<[string, string][]>([]);

async function read(): Promise<void> {
  await nextTick();
  const style = getComputedStyle(document.documentElement);
  values.value = VARIABLES.map((name) => {
    let value = style.getPropertyValue(name).trim();
    // A font stack is long: the first family is the one the theme chose.
    if (name.includes('font')) value = (value.split(',')[0] ?? '').replace(' Variable', '');
    return [name, value];
  });
}
onMounted(read);
watch(() => props.revision, read);
</script>

<template>
  <section class="summary" aria-labelledby="summary-title">
    <div class="summary__text">
      <h1 id="summary-title">Diseña aquí, pega en tu proyecto</h1>
      <p>
        Cada cambio se escribe en variables CSS que usan todos los componentes de Tessen. Cuando te
        guste, pulsa «Exportar» y llévatelas.
      </p>
    </div>
    <pre
      class="summary__code"
      aria-label="Algunas variables del tema"
    ><code><span v-for="[name, value] in values" :key="name">{{ name }}: <b>{{ value }}</b>;
</span></code></pre>
    <div class="summary__scale">
      <p>De tu color de acento salen estos 11 tonos.</p>
      <ol>
        <li v-for="step in STEPS" :key="step">
          <span :style="{ background: `var(--tessen-color-brand-${step})` }" />
          {{ step }}
        </li>
      </ol>
    </div>
  </section>
</template>
