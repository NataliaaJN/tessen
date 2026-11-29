// The icon set, read at build time from @tessen-ui/icons.
import manifest from '@tessen-ui/icons/manifest.json';

export type IconEntry = (typeof manifest)[number];

export const icons: IconEntry[] = manifest;

/** Icons by category, keeping the catalog order. */
export function iconGroups(): { id: string; label: string; list: IconEntry[] }[] {
  const groups = new Map<string, { id: string; label: string; list: IconEntry[] }>();
  for (const icon of icons) {
    const group = groups.get(icon.category) ?? {
      id: icon.category,
      label: icon.categoryLabel,
      list: [],
    };
    group.list.push(icon);
    groups.set(icon.category, group);
  }
  return [...groups.values()];
}

/** Shapes of one icon, to inline inside an `<svg viewBox="0 0 24 24">`. */
export function iconBody(name: string): string {
  const icon = icons.find((i) => i.name === name);
  if (!icon) throw new Error(`Unknown icon "${name}"`);
  return icon.body;
}
