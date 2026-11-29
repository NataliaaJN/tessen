# @tessen-ui/icons

Original Tessen icon set turned into Vue components, React components, plain SVG files and one sprite. Internal package (`private`, never published, see [ADR 0015](../../docs/planning/13-architecture-decisions/0015-npm-namespace-provisional-no-publication.md)); docs call it `@tessen/icons`. Spec: [`04` §3.8](../../docs/planning/04-design-system-specification.md).

## Use

```ts
import { CheckIcon, SearchIcon } from '@tessen-ui/icons/vue'; // or '@tessen-ui/icons/react'
```

```vue
<CheckIcon />
<!-- decorative: aria-hidden -->
<SearchIcon title="Search" :size="16" class="t-input__icon" />
<!-- announced: role="img" + <title> -->
```

| Prop          | Default | Notes                                                                                                                 |
| ------------- | ------- | --------------------------------------------------------------------------------------------------------------------- |
| `size`        | `24`    | Grid is 24 px; 16 and 20 are the supported smaller sizes                                                              |
| `strokeWidth` | `1.6`   |                                                                                                                       |
| `title`       | -       | Makes the icon meaningful. `aria-label`/`aria-labelledby` do the same. Without any of them the icon is hidden from AT |
| anything else | -       | Passed to the `<svg>` (`class`, `style`, events...). Colour comes from `currentColor`                                 |

Other entry points: `@tessen-ui/icons/svg/<name>.svg`, `@tessen-ui/icons/sprite.svg` (`<use href="sprite.svg#tessen-icon-check"/>`) and `@tessen-ui/icons/manifest.json` (name, component, symbol, category, search words and shapes; used by the docs page `/icons/`). `vue` and `react` are optional peers; importing one subpath never loads the other. Components are plain named exports with `/*#__PURE__*/`, so unused icons tree-shake.

## Drawing rules

- 24 px grid, live area from 3 to 21, stroke 1.6, round caps and joins, `currentColor`, no fills.
- Geometric shapes: straight edges where possible, 1 to 2 px corner radius, circles of radius 8.5 for status icons.
- A dot is a zero length segment (`h.01`).

## Adding an icon

1. Add `src/svg/<kebab-name>.svg` (shapes only: `path`, `circle`, `ellipse`, `rect`, `line`, `polyline`, `polygon`).
2. List it, with its search words, in one category of `src/catalog.json`.
3. `pnpm build`. SVGO optimizes it and the pipeline rejects anything it cannot represent (groups, text, other viewBox, non-kebab names, icons missing from the catalog).

The component is named `<PascalName>Icon` (`chevron-down` becomes `ChevronDownIcon`). Naming is provisional until D-03/ADR 0011 is decided.

## History

- The first set (F1-T04) was 35 icons copied from Lucide. It was replaced on 2026-11-29 by original Tessen drawings (D-07), following the style of the documentation chrome icons, which are now part of the set. `trash-2` became `trash`.
- Sprite symbols carry the stroke attributes on the `<symbol>`, so `<use>` needs no extra styling. Every output is generated from the same parsed shapes, so Vue, React, SVG and sprite cannot diverge.
- Not included: brand icons (logo, favicons) and a `<Icon name>` dynamic component.
