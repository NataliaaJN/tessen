<script setup lang="ts">
import { TButton, TPopover, TPopoverContent, TPopoverTitle, TPopoverTrigger } from '@tessen-ui/vue';
import { jumpTo, reset, studio } from '../state';

const time = (at: number): string =>
  new Date(at).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
</script>

<template>
  <TPopover placement="bottom">
    <TPopoverTrigger class="history-trigger">Historial</TPopoverTrigger>
    <TPopoverContent>
      <TPopoverTitle>Historial</TPopoverTitle>
      <ol class="history" reversed>
        <li v-for="(e, i) in studio.history.entries.slice().reverse()" :key="e.at + e.label + i">
          <button
            type="button"
            class="link-button"
            :aria-current="
              studio.history.entries.length - 1 - i === studio.history.cursor ? 'step' : undefined
            "
            @click="jumpTo(studio.history.entries.length - 1 - i)"
          >
            {{ e.label }} <small>{{ time(e.at) }}</small>
          </button>
        </li>
      </ol>
      <TButton size="sm" variant="outline" @click="reset">Volver al tema base</TButton>
    </TPopoverContent>
  </TPopover>
</template>
