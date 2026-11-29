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
  ThumbnailCarousel,
  ProgressCarousel,
  Coverflow,
  Carousel,
  QuantityStack,
  CrossingList,
  BookingFlow,
  StageDetail,
  GatherSelect,
  Magnifier,
  ProcessRing,
  TransferBridge,
  DepthTrail,
  ApprovalStamp,
  TideMenu,
  PrismViews,
  LayerReveal,
  BeamLink,
  SplitFlap,
  AccordionGallery,
  ExpandingCards,
  StackingCards,
  SwapGrid,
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
  'swap-grid': () => (
    <SwapGrid
      label="Elige dos piezas para intercambiarlas"
      style={{ inlineSize: 240, '--t-swap-grid-min': '4.5rem' } as CSSProperties}
      items={[
        { value: 'notes', label: 'Notas', icon: '📝' },
        { value: 'music', label: 'Música', icon: '🎧' },
        { value: 'photos', label: 'Fotos', icon: '📷' },
        { value: 'map', label: 'Mapa', icon: '🧭' },
        { value: 'chat', label: 'Chat', icon: '💬' },
        { value: 'files', label: 'Archivos', icon: '📁' },
      ]}
    />
  ),
  'stacking-cards': () => (
    <StackingCards
      label="Pasos"
      style={
        {
          inlineSize: 230,
          '--t-stacking-cards-height': '10rem',
          '--t-stacking-cards-card-height': '6rem',
        } as CSSProperties
      }
      items={[
        { value: 'research', title: 'Investigar', description: 'Desliza hacia abajo.' },
        { value: 'sketch', title: 'Bocetar', description: 'Probar mucho.' },
        { value: 'build', title: 'Construir', description: 'Hacerlo real.' },
        { value: 'ship', title: 'Entregar', description: 'Que se use.' },
      ]}
    />
  ),
  'expanding-cards': () => (
    <ExpandingCards
      closeLabel="Cerrar"
      style={{ inlineSize: 240, '--t-expanding-cards-height': '10rem' } as CSSProperties}
      items={[
        { value: 'research', title: 'Investigar', description: 'Mirar antes de dibujar.' },
        { value: 'sketch', title: 'Bocetar', description: 'Probar mucho y elegir poco.' },
        { value: 'build', title: 'Construir', description: 'Hacerlo real y probarlo.' },
        { value: 'ship', title: 'Entregar', description: 'Dejar que se use.' },
      ]}
    />
  ),
  'accordion-gallery': () => (
    <AccordionGallery
      style={{ inlineSize: 260, '--t-accordion-gallery-height': '9rem' } as CSSProperties}
      items={[
        { value: 'studio', title: 'Estudio', description: 'Donde nacen.', icon: '🎨' },
        { value: 'library', title: 'Archivo', description: 'A mano.', icon: '📚' },
        { value: 'garden', title: 'Jardín', description: 'Una pausa.', icon: '🌿' },
        { value: 'workshop', title: 'Taller', description: 'Materiales.', icon: '🛠️' },
      ]}
    />
  ),
  'split-flap': () => <SplitFlap text="Puerta 12" style={big} />,
  'beam-link': () => (
    <BeamLink
      hub="Bandeja"
      style={{ inlineSize: 250 }}
      items={[
        { value: 'mail', label: 'Correo', icon: '✉️' },
        { value: 'files', label: 'Archivos', icon: '📁' },
        { value: 'chat', label: 'Chat', icon: '💬' },
      ]}
    />
  ),
  'layer-reveal': () => (
    <LayerReveal style={{ inlineSize: 260, '--t-layer-reveal-height': '11rem' } as CSSProperties} label="Descubrir las capas" items={[
  { value: 'base', title: 'Fundamentos', description: 'Tokens y tipografía.' },
  { value: 'material', title: 'Materiales', description: 'Superficies y luz.' },
  { value: 'experience', title: 'Experiencia', description: 'Lo que se toca.' },
]} />
  ),
  'prism-views': () => (
    <PrismViews style={{ inlineSize: 260 } as CSSProperties} label="Vistas" items={[
  { value: 'ideas', title: 'Ideas', stat: '08', description: 'Posibilidades abiertas' },
  { value: 'doing', title: 'En curso', stat: '03', description: 'Con toda tu atención' },
  { value: 'done', title: 'Hecho', stat: '05', description: 'Un poco más cerca' },
]} />
  ),
  'tide-menu': () => (
    <TideMenu style={{ inlineSize: 260 } as CSSProperties} label="Herramientas" items={[
  { value: 'write', title: 'Escribir', description: 'Dale espacio a una idea.', icon: '✏️' },
  { value: 'color', title: 'Color', description: 'Elige el ambiente.', icon: '🎨' },
  { value: 'sound', title: 'Sonido', description: 'Añade ritmo.', icon: '🎵' },
]} />
  ),
  'approval-stamp': () => (
    <ApprovalStamp style={{ inlineSize: 260 } as CSSProperties} title="El detalle final" description="Versión 12" actionLabel="Aprobar versión" resetLabel="Nueva versión" stampLabel="Revisado" />
  ),
  'depth-trail': () => (
    <DepthTrail style={{ inlineSize: 260 } as CSSProperties} backLabel="Volver" nextLabel="Explorar" items={[
  { value: 'collection', title: 'Colección', description: 'Un nivel por descubrir.', icon: '📁' },
  { value: 'materials', title: 'Materiales', description: 'Un paso más.', icon: '🧱' },
  { value: 'piece', title: 'Porcelana', description: 'Has llegado a la pieza.', icon: '🏺' },
]} />
  ),
  'transfer-bridge': () => (
    <TransferBridge style={{ inlineSize: 260 } as CSSProperties} targetLabel="En tu colección" actionLabel="Mover selección" resetLabel="Recuperar" items={[
  { value: 'doc', label: 'Documento', icon: '📄' },
  { value: 'image', label: 'Imagen', icon: '🖼️' },
  { value: 'layers', label: 'Capas', icon: '🗂️' },
  { value: 'note', label: 'Nota', icon: '📝' },
]} />
  ),
  'process-ring': () => (
    <ProcessRing style={{ inlineSize: 260, '--t-process-ring-size': '8.5rem' } as CSSProperties} actionLabel="Completar" resetLabel="Empezar de nuevo" doneLabel="Todo listo" items={[
  { value: 'plan', label: 'Preparar', icon: '📄' },
  { value: 'review', label: 'Revisar', icon: '👀' },
  { value: 'approve', label: 'Aprobar', icon: '✅' },
  { value: 'send', label: 'Enviar', icon: '📨' },
]} />
  ),
  magnifier: () => (
    <Magnifier
      label="Lupa. Muévela con el puntero o las flechas"
      style={{ inlineSize: 240, '--t-magnifier-height': '10rem' } as CSSProperties}
    >
      <div style={{ display: 'grid', gap: 8, textAlign: 'center' }}>
        <strong>Estudio de formas</strong>
        <span>● ▲ ■ ◆ ○ △ □ ◇</span>
        <small>La letra pequeña, de cerca</small>
      </div>
    </Magnifier>
  ),
  'gather-select': () => (
    <GatherSelect style={{ inlineSize: 260 } as CSSProperties} actionLabel="Agrupar" clearLabel="Limpiar" countLabel="elegidas" items={[
  { value: 'one', label: 'Estudio 1', icon: '🔶' },
  { value: 'two', label: 'Estudio 2', icon: '🔷' },
  { value: 'three', label: 'Estudio 3', icon: '🟢' },
  { value: 'four', label: 'Estudio 4', icon: '🟣' },
]} />
  ),
  'stage-detail': () => (
    <StageDetail style={{ inlineSize: 250, '--t-stage-detail-height': '11rem' } as CSSProperties} closeLabel="Volver" items={[
  { value: 'shape', title: 'Forma', description: 'Una superficie, una intención y espacio.', icon: '🔶' },
  { value: 'matter', title: 'Materia', description: 'El material cambia lo que se siente.', icon: '🟩' },
  { value: 'rhythm', title: 'Ritmo', description: 'Repetir y pausar le da pulso.', icon: '🟡' },
]} />
  ),
  'booking-flow': () => (
    <BookingFlow style={{ inlineSize: 240 } as CSSProperties} confirmLabel="Confirmar horario" confirmedLabel="Reservado" changeLabel="Cambiar" days={[
  { value: 'mon', weekday: 'Lun', label: '16', times: [
      '09:00',
      '11:30',
      '16:00',
    ] },
  { value: 'tue', weekday: 'Mar', label: '17', times: [
      '10:00',
      '12:30',
    ] },
  { value: 'wed', weekday: 'Mié', label: '18', times: [
      '09:30',
      '15:00',
      '17:30',
    ] },
  { value: 'thu', weekday: 'Jue', label: '19', times: [
      '11:00',
      '13:00',
    ] },
]} />
  ),
  'crossing-list': () => (
    <CrossingList style={{ inlineSize: 260 } as CSSProperties} todoLabel="Por hacer" doneLabel="Hecho" items={[
  { value: 'research', label: 'Investigar' },
  { value: 'prototype', label: 'Prototipar' },
  { value: 'polish', label: 'Afinar' },
]} />
  ),
  'quantity-stack': () => (
    <QuantityStack style={{ inlineSize: 260 } as CSSProperties} label="Cuaderno" price={12} locale="es-ES" summaryLabel="Resumen" orderLabel="Simular pedido" addLabel="Añadir uno" removeLabel="Quitar uno" />
  ),
  'carousel': () => (
    <Carousel style={{ inlineSize: 260, '--t-carousel-height': '7rem' } as CSSProperties} label="Espacios" items={[
  { value: 'studio', title: 'Estudio', description: 'Donde nacen las ideas.', icon: '🎨' },
  { value: 'library', title: 'Archivo', description: 'Referencias a mano.', icon: '📚' },
  { value: 'garden', title: 'Jardín', description: 'Una pausa para pensar.', icon: '🌿' },
  { value: 'workshop', title: 'Taller', description: 'Materiales y oficio.', icon: '🛠️' },
  { value: 'terrace', title: 'Terraza', description: 'Aire fresco.', icon: '🌅' },
]} />
  ),
  'coverflow': () => (
    <Coverflow style={{ inlineSize: 260, '--t-coverflow-height': '6.5rem', '--t-coverflow-width': '5.5rem' } as CSSProperties} label="Espacios" items={[
  { value: 'studio', title: 'Estudio', description: 'Donde nacen las ideas.', icon: '🎨' },
  { value: 'library', title: 'Archivo', description: 'Referencias a mano.', icon: '📚' },
  { value: 'garden', title: 'Jardín', description: 'Una pausa para pensar.', icon: '🌿' },
  { value: 'workshop', title: 'Taller', description: 'Materiales y oficio.', icon: '🛠️' },
  { value: 'terrace', title: 'Terraza', description: 'Aire fresco.', icon: '🌅' },
]} />
  ),
  'progress-carousel': () => (
    <ProgressCarousel style={{ inlineSize: 260, '--t-progress-carousel-height': '5rem' } as CSSProperties} label="Espacios" pauseLabel="Pausar" playLabel="Reanudar" items={[
  { value: 'studio', title: 'Estudio', description: 'Donde nacen las ideas.', icon: '🎨' },
  { value: 'library', title: 'Archivo', description: 'Referencias a mano.', icon: '📚' },
  { value: 'garden', title: 'Jardín', description: 'Una pausa para pensar.', icon: '🌿' },
]} />
  ),
  'thumbnail-carousel': () => (
    <ThumbnailCarousel style={{ inlineSize: 260, '--t-thumbnail-carousel-height': '5.5rem' } as CSSProperties} label="Galería" items={[
  { value: 'studio', title: 'Estudio', description: 'Donde nacen las ideas.', icon: '🎨' },
  { value: 'library', title: 'Archivo', description: 'Referencias a mano.', icon: '📚' },
  { value: 'garden', title: 'Jardín', description: 'Una pausa para pensar.', icon: '🌿' },
  { value: 'workshop', title: 'Taller', description: 'Materiales y oficio.', icon: '🛠️' },
  { value: 'terrace', title: 'Terraza', description: 'Aire fresco.', icon: '🌅' },
]} />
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
  'orbit-menu': () => (
    <OrbitMenu
      label="Abrir herramientas"
      items={tools}
      style={{ '--t-orbit-menu-radius': '4.5rem', zoom: 0.8 } as CSSProperties}
    />
  ),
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
