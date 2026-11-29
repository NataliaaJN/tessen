<script setup lang="ts">
import { STEPS, describeSeed, generateScale } from '@tessen-ui/theme';
import type { Density, MotionMode } from '@tessen-ui/theme';
import { TNativeSelect, TRadio, TRadioGroup } from '@tessen-ui/vue';
import { computed } from 'vue';
import { ACCENT_SWATCHES, FONT_CHOICES } from '../fonts';
import { edit, theme } from '../state';
import ColorField from './ColorField.vue';

const scale = computed(() => generateScale(theme.value.accent));
const seed = computed(() => describeSeed(theme.value.accent));

const densities: [Density, string][] = [
  ['compact', 'Compacta'],
  ['default', 'Normal'],
  ['comfortable', 'Cómoda'],
];
const motions: [MotionMode, string][] = [
  ['full', 'Completo'],
  ['reduced', 'Reducido'],
  ['off', 'Sin movimiento'],
];

function fontOptions(kind: 'sans' | 'display' | 'mono'): string[] {
  const current = theme.value.fonts[kind];
  const list: readonly string[] = FONT_CHOICES[kind];
  return list.includes(current) ? [...list] : [current, ...list];
}
</script>

<template>
  <div class="panel-body">
    <section aria-labelledby="q-accent">
      <h3 id="q-accent">Color de acento</h3>
      <ul class="swatches" aria-label="Colores sugeridos">
        <li v-for="s in ACCENT_SWATCHES" :key="s.hex">
          <button
            type="button"
            class="swatch"
            :style="{ background: s.hex }"
            :aria-label="s.label"
            :aria-pressed="theme.accent.toUpperCase() === s.hex.toUpperCase()"
            :title="s.label"
            @click="edit('Acento', (t) => (t.accent = s.hex))"
          />
        </li>
      </ul>
      <ColorField
        label="Color de acento"
        :model-value="theme.accent"
        @update:model-value="(hex) => edit('Acento', (t) => (t.accent = hex))"
      />
      <ol class="ramp" aria-label="Escala generada">
        <li
          v-for="step in STEPS"
          :key="step"
          :style="{ background: scale[step] }"
          :title="`${step} · ${scale[step]}`"
        >
          <span class="sr-only">{{ step }}: {{ scale[step] }}</span>
        </li>
      </ol>
      <p class="hint">
        Contraste de tu color: {{ seed.white }}:1 con blanco y {{ seed.black }}:1 con negro. La
        escala generada mantiene los componentes legibles con cualquier tono.
      </p>
    </section>

    <section aria-labelledby="q-shape">
      <h3 id="q-shape">Forma y densidad</h3>
      <label class="range">
        <span class="range__head">
          <span>Radio de esquina</span>
          <output>{{ theme.radius }} px</output>
        </span>
        <input
          type="range"
          min="0"
          max="16"
          step="1"
          :value="theme.radius"
          @input="
            (e) => edit('Radio', (t) => (t.radius = Number((e.target as HTMLInputElement).value)))
          "
        />
        <span class="range__ends"><span>Preciso</span><span>Orgánico</span></span>
      </label>
      <p class="field-label" aria-hidden="true">Densidad</p>
      <TRadioGroup
        aria-label="Densidad"
        orientation="horizontal"
        :model-value="theme.density"
        @update:model-value="(v: string) => edit('Densidad', (t) => (t.density = v as Density))"
      >
        <TRadio v-for="[value, label] in densities" :key="value" :value="value">{{ label }}</TRadio>
      </TRadioGroup>
    </section>

    <section aria-labelledby="q-type">
      <h3 id="q-type">Tipografía</h3>
      <label
        v-for="[kind, label] in [
          ['sans', 'Texto'],
          ['display', 'Titulares'],
          ['mono', 'Código'],
        ] as const"
        :key="kind"
        class="select-row"
      >
        <span>{{ label }}</span>
        <TNativeSelect
          size="sm"
          :model-value="theme.fonts[kind]"
          :aria-label="`Fuente de ${label.toLowerCase()}`"
          @update:model-value="(v: string) => edit('Fuente', (t) => (t.fonts[kind] = v))"
        >
          <option v-for="f in fontOptions(kind)" :key="f" :value="f">{{ f }}</option>
        </TNativeSelect>
      </label>
      <p class="hint">
        La vista previa incluye Manrope, Outfit y JetBrains Mono. Las demás deben estar instaladas o
        cargadas en tu aplicación.
      </p>
    </section>

    <section aria-labelledby="q-motion">
      <h3 id="q-motion">Movimiento</h3>
      <TRadioGroup
        aria-label="Movimiento"
        orientation="horizontal"
        :model-value="theme.motion"
        @update:model-value="(v: string) => edit('Movimiento', (t) => (t.motion = v as MotionMode))"
      >
        <TRadio v-for="[value, label] in motions" :key="value" :value="value">{{ label }}</TRadio>
      </TRadioGroup>
      <p class="hint">
        «Reducido» necesita <code>data-tessen-motion="reduced"</code> en tu
        <code>&lt;html&gt;</code>. «Sin movimiento» exporta las duraciones a 0 ms.
      </p>
    </section>
  </div>
</template>
