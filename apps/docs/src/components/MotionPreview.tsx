// Muestras vivas de las piezas de movimiento, usadas en el catálogo y en la sección Motion.
import {
  Card,
  CardStack,
  CompareSlider,
  CountUp,
  Dock,
  FlipCard,
  GlideNav,
  Highlight,
  HoldButton,
  Magnetic,
  Button,
  FlipGrid,
  FloatingMenu,
  LogoCarousel,
  PixelReveal,
  PointerTrail,
  Preloader,
  RadialGallery,
  RollText,
  Slideshow,
  SplitReveal,
  TextRepel,
  UnderlayNav,
  WeightWave,
  BorderBeam,
  Burst,
  CardDeck,
  CardFan,
  DropZone,
  Foil,
  Knob,
  Loader,
  Odometer,
  ProgressRing,
  Receipt,
  ScrollFade,
  Signature,
  TactileButton,
  WavyText,
  Marquee,
  MorphIsland,
  OrbitMenu,
  Reveal,
  ScrambleText,
  ShimmerText,
  SortableList,
  SpotlightCard,
  StatusButton,
  TextReveal,
  TextSwap,
  Typewriter,
  Veil,
} from '@tessen-ui/react';
import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';

const tools = [
  { value: 'draw', label: 'Anotar', icon: '✏️' },
  { value: 'save', label: 'Guardar', icon: '💾' },
  { value: 'color', label: 'Dar color', icon: '🎨' },
  { value: 'sort', label: 'Organizar', icon: '🗂️' },
];

const big = { fontSize: '1.35rem', fontWeight: 600 } as const;

function HoldDemo() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <HoldButton tone="danger" onConfirm={() => setCount((n) => n + 1)}>
        Mantén para eliminar
      </HoldButton>
      <small aria-live="polite">{count ? `Confirmado ${count}` : 'Suelta antes para cancelar'}</small>
    </div>
  );
}

function StatusDemo() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus(status === 'loading' ? 'success' : 'idle'), 1600);
    return () => clearTimeout(timer);
  }, [status]);
  return (
    <StatusButton
      status={status}
      loadingLabel="Publicando"
      successLabel="Publicado"
      onClick={() => status === 'idle' && setStatus('loading')}
    >
      Publicar
    </StatusButton>
  );
}

function ReceiptDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 10, justifyItems: 'center', inlineSize: 230 }}>
      <Button size="sm" variant="secondary" onClick={() => setOpen(!open)}>
        {open ? 'Guardar resguardo' : 'Pagar'}
      </Button>
      <Receipt
        open={open}
        title="Plan Estudio"
        items={[
          { value: 'plan', title: 'Anual', description: '192,00 €' },
          { value: 'vat', title: 'IVA', description: '40,32 €' },
          { value: 'total', title: 'Total', description: '232,32 €' },
        ]}
      />
    </div>
  );
}

const stroke =
  'M8 40 C 30 5, 45 5, 40 35 S 60 55, 75 28 S 100 20, 105 38 S 135 45, 150 22 S 175 30, 192 18';

/** Carga simulada para la muestra: parada (en reposo) enseña el contenido ya listo. */
function PreloaderDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(100);
  useEffect(() => {
    if (root.current?.closest('[data-tessen-motion="off"]')) return;
    setProgress(0);
    const timer = setInterval(() => setProgress((p) => Math.min(p + 4, 100)), 70);
    return () => clearInterval(timer);
  }, []);
  return (
    <div ref={root} style={{ inlineSize: 230 }}>
      <Preloader progress={progress} label="Cargando">
        <div className="pv-compare" data-side="after">
          Todo listo
        </div>
      </Preloader>
    </div>
  );
}

const places = [
  { value: 'idea', label: 'Idea', icon: '💡' },
  { value: 'form', label: 'Forma', icon: '📐' },
  { value: 'detail', label: 'Detalle', icon: '🔍' },
  { value: 'ship', label: 'Entrega', icon: '📦' },
];

export const motionPreviews: Record<string, () => ReactNode> = {
  'border-beam': () => (
    <BorderBeam style={{ inlineSize: 230 }}>
      <strong>Se está preparando</strong>
      <p>La luz señala dónde mirar.</p>
    </BorderBeam>
  ),
  burst: () => (
    <Burst count={12}>
      <Button>Celebrar</Button>
    </Burst>
  ),
  'card-deck': () => (
    <CardDeck
      nextLabel="Siguiente"
      previousLabel="Anterior"
      style={{ '--t-card-deck-width': '9rem', '--t-card-deck-height': '8rem' } as CSSProperties}
      items={[
        { value: 'idea', title: 'Idea', description: 'Arrástrame' },
        { value: 'form', title: 'Forma', description: 'Y a por otra' },
        { value: 'detail', title: 'Detalle', description: 'Con un gesto' },
        { value: 'ship', title: 'Entrega', description: 'Vuelta a empezar' },
      ]}
    />
  ),
  'card-fan': () => (
    <CardFan
      aria-label="Mano de opciones"
      items={[
        { value: 'idea', label: 'Idea', icon: '💡' },
        { value: 'form', label: 'Forma', icon: '📐' },
        { value: 'detail', label: 'Detalle', icon: '🔍' },
        { value: 'ship', label: 'Entrega', icon: '📦' },
      ]}
    />
  ),
  'drop-zone': () => (
    <DropZone multiple style={{ inlineSize: 230 }}>
      Suelta un archivo o elígelo
    </DropZone>
  ),
  foil: () => (
    <Foil style={{ inlineSize: 220 }}>
      <strong>Edición de colección</strong>
      <p>Nº 024 / 100</p>
    </Foil>
  ),
  knob: () => <Knob label="Volumen" defaultValue={40} />,
  loader: () => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
      <Loader label="Cargando" />
      <Loader variant="bars" label="Procesando" />
      <Loader variant="orbit" label="Sincronizando" />
    </div>
  ),
  odometer: () => <Odometer value={48215} locale="es-ES" style={{ fontSize: '2.5rem' }} />,
  'progress-ring': () => <ProgressRing value={72} label="Subida" />,
  receipt: () => <ReceiptDemo />,
  'scroll-fade': () => (
    <ScrollFade label="Actividad" style={{ inlineSize: 220, blockSize: 170 }}>
      {['Portada', 'Interiores', 'Créditos', 'Tipografía', 'Color', 'Retícula', 'Entrega'].map(
        (item) => (
          <p key={item} className="pv-row">
            {item}
          </p>
        ),
      )}
    </ScrollFade>
  ),
  signature: () => <Signature path={stroke} label="Firma de ejemplo" />,
  'tactile-button': () => (
    <div style={{ display: 'flex', gap: 14 }}>
      <TactileButton>Continuar</TactileButton>
      <TactileButton tone="neutral">Volver</TactileButton>
    </div>
  ),
  'wavy-text': () => <WavyText text="Pensando ideas…" style={big} />,
  'flip-grid': () => (
    <FlipGrid
      allLabel="Todo"
      columnsLabel="Columnas"
      columnOptions={[3, 2]}
      style={{ inlineSize: 220 }}
      items={[
        { value: 'paper', label: 'Papel', group: 'Materia' },
        { value: 'grid', label: 'Retícula', group: 'Forma' },
        { value: 'glass', label: 'Cristal', group: 'Materia' },
        { value: 'type', label: 'Letra', group: 'Forma' },
        { value: 'metal', label: 'Metal', group: 'Materia' },
      ]}
    />
  ),
  'floating-menu': () => <FloatingMenu label="Abrir menú" items={places} />,
  'logo-carousel': () => (
    <LogoCarousel
      interval={1400}
      items={['Vue', 'React', 'Tokens', 'Temas', 'Motion', 'Accesible', 'Rápido', 'Claro', 'Ligero'].map(
        (label) => ({ value: label, label }),
      )}
    />
  ),
  'pixel-reveal': () => (
    <PixelReveal style={{ inlineSize: 230 }}>
      <div className="pv-compare" data-side="after">
        Bloque a bloque
      </div>
    </PixelReveal>
  ),
  'pointer-trail': () => (
    <PointerTrail items={places} style={{ inlineSize: '100%' }}>
      Mueve el cursor por aquí
    </PointerTrail>
  ),
  preloader: () => <PreloaderDemo />,
  'radial-gallery': () => <RadialGallery aria-label="Galería" items={places} />,
  'roll-text': () => <RollText text="Explorar la colección" style={big} />,
  slideshow: () => (
    <Slideshow
      aria-label="Pasos"
      previousLabel="Anterior"
      nextLabel="Siguiente"
      style={{ inlineSize: 250 }}
      items={[
        { value: 'a', title: 'Observar', description: 'Mirar un poco más despacio.' },
        { value: 'b', title: 'Organizar', description: 'Cada cosa en su sitio.' },
        { value: 'c', title: 'Revisar', description: 'Un último vistazo.' },
      ]}
    />
  ),
  'split-reveal': () => (
    <SplitReveal openLabel="Descubrir" closeLabel="Cerrar" style={{ inlineSize: 230 }}>
      <strong>La nueva colección</strong>
    </SplitReveal>
  ),
  'text-repel': () => <TextRepel text="Guarda las distancias" style={big} />,
  'underlay-nav': () => (
    <UnderlayNav label="Menú" items={places} style={{ inlineSize: 250 }}>
      <p>Tu espacio de estudio.</p>
    </UnderlayNav>
  ),
  'weight-wave': () => <WeightWave text="Siente el peso" style={{ fontSize: '1.8rem' }} />,
  'card-stack': () => (
    <CardStack
      expandLabel="Ver actividad"
      collapseLabel="Recoger"
      items={[
        { value: 'a', title: 'Nueva propuesta de portada', description: 'Hace 1 min' },
        { value: 'b', title: 'Comentarios en la tipografía', description: 'Hace 2 min' },
        { value: 'c', title: 'La revisión está preparada', description: 'Hace 3 min' },
      ]}
    />
  ),
  'compare-slider': () => (
    <CompareSlider
      label="Comparar boceto y material"
      style={{ inlineSize: 240 }}
      before={<div className="pv-compare" data-side="before">Estructura</div>}
      after={<div className="pv-compare" data-side="after">Materia</div>}
    />
  ),
  'count-up': () => <CountUp value={12480} locale="es-ES" style={{ fontSize: '2.5rem' }} />,
  dock: () => <Dock aria-label="Herramientas" items={tools} defaultValue="save" />,
  'flip-card': () => (
    <FlipCard
      flipLabel="Girar ficha"
      style={{ inlineSize: 220 }}
      front={<strong>Porcelana</strong>}
      back={<span>Mate, fría, precisa.</span>}
    />
  ),
  'glide-nav': () => (
    <GlideNav
      aria-label="Tablero"
      items={[
        { value: 'ideas', label: 'Ideas' },
        { value: 'doing', label: 'En curso' },
        { value: 'done', label: 'Hecho' },
      ]}
    />
  ),
  highlight: () => (
    <div style={{ ...big, display: 'grid', gap: 14, justifyItems: 'center' }}>
      <span>
        Menos, <Highlight>pero mejor</Highlight>.
      </span>
      <span>
        Una idea <Highlight effect="underline">con intención</Highlight>
      </span>
      <Highlight effect="circle">Revisado</Highlight>
    </div>
  ),
  'hold-button': () => <HoldDemo />,
  magnetic: () => (
    <Magnetic strength={14}>
      <Button>Acércate</Button>
    </Magnetic>
  ),
  marquee: () => (
    <Marquee
      duration={14}
      pauseLabel="Pausar"
      playLabel="Seguir"
      style={{ inlineSize: '100%' }}
    >
      {['Tokens', 'Temas', 'Vue', 'React', 'Accesible'].map((word) => (
        <span key={word} className="pv-pill">
          {word}
        </span>
      ))}
    </Marquee>
  ),
  'morph-island': () => (
    <MorphIsland label="Todo empieza aquí">
      Elige una herramienta sin perder de vista dónde estabas.
    </MorphIsland>
  ),
  'orbit-menu': () => <OrbitMenu label="Abrir herramientas" items={tools} />,
  reveal: () => (
    <Reveal stagger style={{ display: 'grid', gap: 8, inlineSize: 220 }}>
      <Card padding="sm">Observar</Card>
      <Card padding="sm">Organizar</Card>
      <Card padding="sm">Revisar</Card>
    </Reveal>
  ),
  'scramble-text': () => <ScrambleText text="ACCESO CONCEDIDO" style={big} />,
  'shimmer-text': () => <ShimmerText style={big}>Preparando tu espacio…</ShimmerText>,
  'sortable-list': () => (
    <SortableList
      moveUpLabel="Subir"
      moveDownLabel="Bajar"
      style={{ inlineSize: 230 }}
      items={[
        { value: 'find', label: 'Encontrar una idea' },
        { value: 'shape', label: 'Darle forma' },
        { value: 'detail', label: 'Cuidar el detalle' },
      ]}
    />
  ),
  'spotlight-card': () => (
    <SpotlightCard tilt style={{ inlineSize: 230 }}>
      <strong>Una superficie, mil matices.</strong>
      <p>Mueve el cursor sobre el material.</p>
    </SpotlightCard>
  ),
  'status-button': () => <StatusDemo />,
  'text-reveal': () => <TextReveal text="Que el movimiento tenga algo que decir" style={big} />,
  'text-swap': () => (
    <span style={big}>
      Diseña más <TextSwap words={['claro', 'ágil', 'tranquilo']} />
    </span>
  ),
  typewriter: () => <Typewriter text="Dale espacio a una idea." style={big} />,
  veil: () => (
    <Veil revealLabel="Consultar borrador" hideLabel="Ocultar" style={{ inlineSize: 220 }}>
      <strong>Una idea todavía en proceso.</strong>
      <p>Darle tiempo también forma parte del trabajo.</p>
    </Veil>
  ),
};
