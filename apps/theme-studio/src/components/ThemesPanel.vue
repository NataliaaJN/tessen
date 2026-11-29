<script setup lang="ts">
import { createResolver } from '@tessen-ui/theme';
import type { Density, Theme } from '@tessen-ui/theme';
import { TButton, TInput } from '@tessen-ui/vue';
import { computed, ref } from 'vue';
import { tokenData } from '../data';
import { STUDIO_PRESETS } from '../presets';
import {
  applyPreset,
  loadSavedTheme,
  removeSavedTheme,
  saveCurrent,
  studio,
  theme,
} from '../state';

const title = ref('');

function onSave(): void {
  saveCurrent(title.value || theme.value.name);
  title.value = '';
}

const densityName: Record<Density, string> = {
  compact: 'compacta',
  default: 'normal',
  comfortable: 'cómoda',
};

/** Each tile is a small specimen painted with the values the preset really produces. */
function specimen(t: Theme): Record<string, string> {
  const resolver = createResolver(t, tokenData);
  const color = (path: string): string => resolver.color(path, t.previewMode) ?? '';
  return {
    '--s-canvas': color('color.surface.canvas'),
    '--s-ink': color('color.text.primary'),
    '--s-accent': color('color.action.primary.default'),
    '--s-radius': `${t.radius}px`,
  };
}
const tiles = STUDIO_PRESETS.map((p) => ({
  ...p,
  style: specimen(p.theme),
  json: JSON.stringify(p.theme),
}));
const current = computed(() => JSON.stringify(theme.value));
</script>

<template>
  <div class="panel-body">
    <section aria-labelledby="t-presets">
      <h2 id="t-presets" class="side-title">Empieza con un preset</h2>
      <ul class="presets">
        <li v-for="p in tiles" :key="p.id">
          <button
            type="button"
            class="preset"
            :title="p.description"
            :aria-pressed="current === p.json"
            @click="applyPreset(p.id)"
          >
            <span class="preset__sample" :style="p.style" aria-hidden="true">
              <span>Aa</span>
              <span class="preset__button" />
            </span>
            <span class="preset__name">{{ p.label }}</span>
            <span class="preset__meta">
              {{ p.theme.previewMode === 'dark' ? 'Oscuro' : 'Claro' }},
              {{ densityName[p.theme.density] }}
            </span>
          </button>
        </li>
      </ul>
    </section>

    <section aria-labelledby="t-saved">
      <h2 id="t-saved" class="side-title">Mis temas</h2>
      <form class="save" @submit.prevent="onSave">
        <TInput
          v-model="title"
          size="sm"
          aria-label="Nombre para guardar"
          :placeholder="theme.name"
        />
        <TButton size="sm" type="submit" variant="secondary">Guardar</TButton>
      </form>
      <p v-if="studio.saved.length === 0" class="hint">
        Guarda el tema actual para volver a él. Se queda solo en este navegador.
      </p>
      <ul v-else class="saved">
        <li v-for="s in studio.saved" :key="s.id">
          <button type="button" class="link-button" @click="loadSavedTheme(s.id)">
            {{ s.title }}
          </button>
          <TButton
            size="sm"
            variant="ghost"
            :aria-label="`Eliminar ${s.title}`"
            @click="removeSavedTheme(s.id)"
            >✕</TButton
          >
        </li>
      </ul>
    </section>
  </div>
</template>
