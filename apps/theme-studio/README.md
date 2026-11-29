# Theme Studio

Create, preview and export Tessen themes. Vite + Vue 3, Spanish UI, runs locally only (no hosting, [ADR 0014](../../docs/planning/13-architecture-decisions/0014-zero-cost-github-first-infrastructure.md)). Engine: [`@tessen-ui/theme`](../../packages/theme/README.md); decisions: [ADR 0017](../../docs/planning/13-architecture-decisions/0017-theme-engine-and-studio.md); status: [`F5-progress.md`](../../docs/planning/F5-progress.md).

```sh
pnpm --filter @tessen-ui/theme-studio dev    # http://localhost:5174
pnpm --filter @tessen-ui/theme-studio build  # dist/ with base /studio/ (the docs build copies it)
pnpm e2e                                     # includes tests/studio.spec.ts (real browser)
```

- **Header:** theme name, undo/redo, history (with "back to the base theme"), import, share link and export.
- **Inspector (left):** `Temas` (presets drawn with their own colours and radius, saved themes in `localStorage`; a first visit opens with `Lima`, defined in `src/presets.ts`), `Ajustes` (accent, shape and density, fonts, motion) and `Tokens` (token tree with aliases, primitives, diff against the base).
- **Stage (right):** the real components in an isolated `iframe` (`preview.html`), five scenes (`Componentes` shows the exported variables, the accent ramp and a gallery), compare with the base theme, light/dark, three widths and the live WCAG contrast audit.
- **Share:** `#t=v1.…` in the URL. **Export:** CSS, DTCG JSON, Tailwind v4, TypeScript, native JSON. **Import:** native JSON or DTCG.
