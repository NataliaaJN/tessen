import { PRESETS, defaultTheme, parseTheme } from '@tessen-ui/theme';
import type { Preset } from '@tessen-ui/theme';

/**
 * The look of the Tessen documentation: lime accent on slate. It lives here and not in
 * `@tessen-ui/theme` because only the Studio offers it. The slate comes from overriding the dark
 * end of the neutral ramp, so the export carries it like any other theme.
 */
const lima: Preset = {
  id: 'lima',
  label: 'Lima',
  description: 'Oscuro pizarra con acento lima, como la documentación de Tessen.',
  theme: parseTheme({
    ...defaultTheme(),
    name: 'lima',
    accent: '#84B820',
    previewMode: 'dark',
    overrides: {
      primitives: {
        'color.neutral.400': '#9AA2B1',
        'color.neutral.700': '#3D4454',
        'color.neutral.800': '#2A303D',
        'color.neutral.900': '#262B36',
        'color.neutral.950': '#20242D',
      },
      light: {},
      dark: {
        'color.border.subtle': '{color.neutral.700}',
        // One step lighter than the base dark theme, so the lime reads bright on slate.
        'color.action.primary.default': '{color.accent.300}',
        'color.action.primary.hover': '{color.accent.200}',
        'color.action.primary.active': '{color.accent.100}',
      },
    },
  }),
};

/** What a first visit opens with. */
export const STARTER = lima;

export const STUDIO_PRESETS: readonly Preset[] = [lima, ...PRESETS];
