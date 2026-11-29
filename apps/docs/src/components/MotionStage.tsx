// Escenario de la sección Motion: cada pieza está quieta hasta que se pasa por su tarjeta (o se
// enfoca, o se toca). Así se ve una animación cada vez y no toda la página a la vez.
import { useEffect, useRef, useState } from 'react';
import ComponentPreview from './ComponentPreview';

/** Se animan al montarse: se vuelven a montar al entrar, y en reposo muestran el estado final. */
const ON_MOUNT = new Set([
  'count-up',
  'highlight',
  'logo-carousel',
  'pixel-reveal',
  'preloader',
  'odometer',
  'progress-ring',
  'reveal',
  'scramble-text',
  'booking-flow',
  'process-ring',
  'quantity-stack',
  'signature',
  'tide-menu',
  'split-flap',
  'text-reveal',
  'text-swap',
  'typewriter',
]);
/** Se mueven en bucle con CSS: basta con pausarlas en reposo (lo hace la hoja de estilos). */
const LOOPS = new Set(['beam-link', 'border-beam', 'loader', 'marquee', 'progress-carousel', 'shimmer-text', 'wavy-text']);

export default function MotionStage({ slug }: { slug: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [take, setTake] = useState(0);
  const onMount = ON_MOUNT.has(slug);

  useEffect(() => {
    const card = root.current?.closest<HTMLElement>('.piece');
    if (!card) return;
    let active = false;
    const play = (next: boolean) => {
      if (next === active) return;
      active = next;
      setPlaying(next);
      card.toggleAttribute('data-playing', next);
      if (onMount) setTake((n) => n + 1);
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') play(true);
    };
    const leave = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' && !card.contains(document.activeElement)) play(false);
    };
    const focus = () => play(true);
    const blur = (event: FocusEvent) => {
      if (!card.contains(event.relatedTarget as Node | null) && !card.matches(':hover')) play(false);
    };
    // En táctil no hay hover: un toque reproduce y tocar fuera detiene.
    const touch = (event: PointerEvent) => {
      if (event.pointerType === 'touch') play(card.contains(event.target as Node));
    };
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);
    card.addEventListener('focusin', focus);
    card.addEventListener('focusout', blur);
    document.addEventListener('pointerdown', touch);
    // El puntero puede estar ya encima cuando la isla termina de cargar.
    if (card.matches(':hover')) play(true);
    return () => {
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
      card.removeEventListener('focusin', focus);
      card.removeEventListener('focusout', blur);
      document.removeEventListener('pointerdown', touch);
    };
  }, [onMount]);

  return (
    <div
      ref={root}
      className="motion-demo"
      data-tessen-motion={onMount && !playing ? 'off' : undefined}
      data-live={onMount || LOOPS.has(slug) ? '' : undefined}
    >
      <div className="motion-take" key={take}>
        <ComponentPreview slug={slug} />
      </div>
    </div>
  );
}
