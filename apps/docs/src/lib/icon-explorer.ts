// Icons page: search, category chips, size and stroke sliders, and the code of the selected icon.

const root = document.querySelector<HTMLElement>('[data-icons]');
if (root) {
  const all = <T extends Element>(selector: string): T[] => [...root.querySelectorAll<T>(selector)];
  const one = <T extends Element>(selector: string): T | null => root.querySelector<T>(selector);

  const search = one<HTMLInputElement>('[data-icons-search]');
  const chips = all<HTMLButtonElement>('[data-icons-filter]');
  const groups = all<HTMLElement>('[data-icons-group]');
  const buttons = all<HTMLButtonElement>('[data-icon]');
  const count = one('[data-icons-count]');
  const empty = one<HTMLElement>('[data-icons-empty]');
  const size = one<HTMLInputElement>('[data-icons-size]');
  const stroke = one<HTMLInputElement>('[data-icons-stroke]');

  // Accent-insensitive: «galon» finds «galón».
  const plain = (text: string): string =>
    text
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase();

  let category = 'all';
  const filter = (): void => {
    const words = plain(search?.value ?? '')
      .split(/\s+/)
      .filter(Boolean);
    let shown = 0;
    for (const group of groups) {
      const inCategory = category === 'all' || group.dataset['iconsGroup'] === category;
      let visible = 0;
      for (const item of group.querySelectorAll<HTMLElement>('[data-icon-item]')) {
        const text = plain(item.dataset['words'] ?? '');
        const ok = inCategory && words.every((w) => text.includes(w));
        item.hidden = !ok;
        if (ok) visible++;
      }
      group.hidden = visible === 0;
      shown += visible;
    }
    if (count) count.textContent = `${shown} ${shown === 1 ? 'icono' : 'iconos'}`;
    if (empty) empty.hidden = shown > 0;
  };
  search?.addEventListener('input', filter);
  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      category = chip.dataset['iconsFilter'] ?? 'all';
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      filter();
    }),
  );

  let selected = buttons.find((b) => b.getAttribute('aria-pressed') === 'true') ?? buttons[0];

  /** Code for the selected icon, reflecting the sliders when they differ from the defaults. */
  const snippets = (button: HTMLButtonElement): Record<string, string> => {
    const { component = '', symbol = '' } = button.dataset;
    const px = size?.value ?? '24';
    const width = stroke?.value ?? '1.6';
    const vue = `${px === '24' ? '' : ` :size="${px}"`}${width === '1.6' ? '' : ` :stroke-width="${width}"`}`;
    const react = `${px === '24' ? '' : ` size={${px}}`}${width === '1.6' ? '' : ` strokeWidth={${width}}`}`;
    const body = button.querySelector('svg')?.innerHTML.replace(/><\/\w+>/g, '/>') ?? '';
    return {
      vue: `import { ${component} } from '@tessen-ui/icons/vue';\n\n<${component}${vue} />`,
      react: `import { ${component} } from '@tessen-ui/icons/react';\n\n<${component}${react} />`,
      sprite: `<svg width="${px}" height="${px}" aria-hidden="true">\n  <use href="sprite.svg#${symbol}" />\n</svg>`,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`,
    };
  };

  const show = (button: HTMLButtonElement): void => {
    selected = button;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    const body = button.querySelector('svg')?.innerHTML ?? '';
    const glyph = one('[data-detail-glyph]');
    if (glyph) glyph.innerHTML = body;
    all('[data-detail-sample]').forEach((s) => (s.innerHTML = body));
    const name = one('[data-detail-name]');
    if (name) name.textContent = button.dataset['icon'] ?? '';
    for (const [id, code] of Object.entries(snippets(button))) {
      const target = one(`[data-detail-code="${id}"]`);
      if (target) target.textContent = code;
    }
  };
  buttons.forEach((button) => button.addEventListener('click', () => show(button)));

  const adjust = (): void => {
    const px = size?.value ?? '24';
    const width = stroke?.value ?? '1.6';
    root.style.setProperty('--icon-size', `${px}px`);
    root.style.setProperty('--icon-stroke', width);
    const sizeOut = one('[data-icons-size-out]');
    if (sizeOut) sizeOut.textContent = `${px} px`;
    const strokeOut = one('[data-icons-stroke-out]');
    if (strokeOut) strokeOut.textContent = width.replace('.', ',');
    if (selected) show(selected);
  };
  size?.addEventListener('input', adjust);
  stroke?.addEventListener('input', adjust);

  const status = one('[data-detail-status]');
  all<HTMLButtonElement>('[data-detail-copy]').forEach((copy) =>
    copy.addEventListener('click', async () => {
      const code = one(`[data-detail-code="${copy.dataset['detailCopy']}"]`)?.textContent ?? '';
      let ok = true;
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        ok = false;
      }
      copy.textContent = ok ? 'Copiado' : 'No se pudo';
      if (status) status.textContent = ok ? 'Código copiado' : 'No se pudo copiar el código';
      setTimeout(() => (copy.textContent = 'Copiar'), 1400);
    }),
  );

  // The browser may restore slider and search values on reload.
  adjust();
  filter();
}
