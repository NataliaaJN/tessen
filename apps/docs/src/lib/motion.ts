// La sección Motion: qué piezas son de movimiento y cómo se agrupan.
import { components, type ComponentDoc } from './data';

export const MOTION = 'motion';

const GROUPS: { id: string; title: string; lead: string; slugs: string[] }[] = [
  {
    id: 'texto',
    title: 'Texto',
    lead: 'Palabras que llegan, cambian o se destacan.',
    slugs: [
      'text-reveal',
      'text-swap',
      'typewriter',
      'scramble-text',
      'highlight',
      'shimmer-text',
      'count-up', 'wavy-text', 'odometer', 'split-flap', 'text-repel', 'weight-wave', 'roll-text'
    ],
  },
  {
    id: 'entrada',
    title: 'Entrada y ambiente',
    lead: 'Cómo aparece el contenido y cómo se mueve de fondo.',
    slugs: ['reveal', 'card-stack', 'marquee', 'signature', 'border-beam', 'loader', 'progress-ring', 'scroll-fade', 'receipt', 'pixel-reveal', 'preloader', 'split-reveal', 'beam-link', 'stacking-cards'],
  },
  {
    id: 'carruseles',
    title: 'Carruseles',
    lead: 'Recorrer una colección sin perder el sitio.',
    slugs: ['carousel', 'coverflow', 'progress-carousel', 'thumbnail-carousel', 'slideshow', 'logo-carousel'],
  },
  {
    id: 'puntero',
    title: 'Puntero y profundidad',
    lead: 'Respuestas a la posición del ratón y a la perspectiva.',
    slugs: ['spotlight-card', 'magnetic', 'dock', 'flip-card', 'compare-slider', 'foil', 'card-fan', 'card-deck', 'accordion-gallery', 'layer-reveal', 'magnifier', 'knob', 'pointer-trail', 'radial-gallery'],
  },
  {
    id: 'accion',
    title: 'Acciones',
    lead: 'El movimiento confirma, informa o revela.',
    slugs: ['hold-button', 'status-button', 'orbit-menu', 'veil', 'tactile-button', 'burst', 'approval-stamp', 'transfer-bridge', 'gather-select', 'booking-flow', 'quantity-stack', 'drop-zone'],
  },
  {
    id: 'continuidad',
    title: 'Navegación y continuidad',
    lead: 'Un mismo objeto cambia de forma o de sitio sin perder el contexto.',
    slugs: ['glide-nav', 'morph-island', 'sortable-list', 'swap-grid', 'prism-views', 'tide-menu', 'depth-trail', 'process-ring', 'stage-detail', 'crossing-list', 'expanding-cards', 'flip-grid', 'floating-menu', 'underlay-nav'],
  },
];

export const motionComponents = components.filter((c) => c.category === MOTION);
export const staticComponents = components.filter((c) => c.category !== MOTION);

export function motionGroups(): { id: string; title: string; lead: string; list: ComponentDoc[] }[] {
  const bySlug = new Map(motionComponents.map((c) => [c.slug, c]));
  // Una pieza sin grupo (o un grupo con un nombre inexistente) desaparecería de la página.
  const grouped = GROUPS.flatMap((g) => g.slugs);
  const wrong = [
    ...grouped.filter((slug) => !bySlug.has(slug)),
    ...[...bySlug.keys()].filter((slug) => !grouped.includes(slug)),
  ];
  if (wrong.length > 0) throw new Error(`Motion groups out of date: ${wrong.join(', ')}`);
  return GROUPS.map(({ slugs, ...group }) => ({
    ...group,
    list: slugs.map((slug) => bySlug.get(slug)!),
  }));
}
