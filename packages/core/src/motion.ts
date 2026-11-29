/**
 * Framework-free behaviour shared by the motion components of Vue and React. Browser APIs are
 * reached through `globalThis`, so importing this on a server is safe.
 */

interface ElementLike {
  closest(selector: string): {
    getAttribute(name: string): string | null;
    hasAttribute(name: string): boolean;
  } | null;
}
type MediaGlobal = { matchMedia?: (query: string) => { matches: boolean } };
type TimerGlobal = {
  setTimeout(run: () => void, ms?: number): unknown;
  clearTimeout(handle: unknown): void;
};
const timers = globalThis as unknown as TimerGlobal;

const matches = (query: string): boolean =>
  (globalThis as MediaGlobal).matchMedia?.(query).matches ?? false;

/**
 * Whether movement may be driven from JavaScript on `element`. Mirrors `resolveMotionMode` of
 * `@tessen-ui/motion` (an optional peer): true only when the resolved mode is `full`.
 */
export function motionAllowed(element: ElementLike): boolean {
  const holder = element.closest('[data-tessen-motion]');
  const mode = holder?.getAttribute('data-tessen-motion');
  if (mode === 'off' || mode === 'reduced') return false;
  if (mode === 'full' && holder?.hasAttribute('data-tessen-motion-override')) return true;
  return !matches('(prefers-reduced-motion: reduce)');
}

/** Pointer effects only make sense with a hovering, precise pointer. */
export const hasFinePointer = (): boolean => matches('(hover: hover) and (pointer: fine)');

/** Value of a count at `progress` (0..1), with a strong ease-out so it lands softly. */
export function countUpValue(from: number, to: number, progress: number): number {
  const t = Math.min(Math.max(progress, 0), 1);
  return t === 1 ? to : from + (to - from) * (1 - (1 - t) ** 4);
}

export function formatCount(value: number, locale: string | undefined, decimals: number): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export const splitWords = (text: string): string[] => text.split(/\s+/).filter(Boolean);

/** Pointer position inside a box (px) and its distance from the centre, from -1 to 1. */
export function pointerOffset(
  rect: { left: number; top: number; width: number; height: number },
  clientX: number,
  clientY: number,
): { x: number; y: number; dx: number; dy: number } {
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const ratio = (value: number, size: number) =>
    size ? Math.min(Math.max((value / size) * 2 - 1, -1), 1) : 0;
  return { x, y, dx: ratio(x, rect.width), dy: ratio(y, rect.height) };
}

/** Degrees a tilting surface turns at its edges. Small on purpose: depth, not spectacle. */
export const TILT_DEGREES = 4;

export type HoldState = 'idle' | 'holding' | 'armed' | 'done';

export interface HoldOptions {
  /** Milliseconds the press must last. Read on every press. */
  duration(): number;
  onState(state: HoldState): void;
  onConfirm(): void;
}

/** How long the confirmed state stays before returning to idle. */
export const HOLD_DONE_MS = 1200;
/** How long an assistive-technology activation waits for its second activation. */
export const HOLD_ARMED_MS = 4000;

/**
 * Press-and-hold confirmation. `press`/`release` come from pointer and keyboard; `activate` is a
 * click without either (screen readers, voice control), which cannot hold, so it confirms on the
 * second activation instead.
 */
export function createHold(options: HoldOptions) {
  let state: HoldState = 'idle';
  let timer: unknown;

  const set = (next: HoldState, after?: () => void, ms?: number) => {
    timers.clearTimeout(timer);
    if (after) timer = timers.setTimeout(after, ms);
    if (state === next) return;
    state = next;
    options.onState(next);
  };
  const confirm = () => {
    set('done', () => set('idle'), HOLD_DONE_MS);
    options.onConfirm();
  };

  return {
    press() {
      if (state === 'holding' || state === 'done') return;
      set('holding', confirm, options.duration());
    },
    release() {
      if (state === 'holding') set('idle');
    },
    activate() {
      if (state === 'armed') confirm();
      else if (state === 'idle') set('armed', () => set('idle'), HOLD_ARMED_MS);
    },
    destroy() {
      timers.clearTimeout(timer);
    },
  };
}

type FrameGlobal = {
  requestAnimationFrame(run: (now: number) => void): number;
  cancelAnimationFrame(handle: number): void;
};
const frames = globalThis as unknown as FrameGlobal;

/** Calls `frame` with a progress from 0 to 1 over `duration` ms. Returns a cancel function. */
export function tween(duration: number, frame: (progress: number) => void): () => void {
  let startedAt: number | undefined;
  let handle = frames.requestAnimationFrame(function tick(now) {
    startedAt ??= now;
    const progress = duration > 0 ? Math.min((now - startedAt) / duration, 1) : 1;
    frame(progress);
    if (progress < 1) handle = frames.requestAnimationFrame(tick);
  });
  return () => frames.cancelAnimationFrame(handle);
}

/** Calls `step` every `ms` until the returned function runs. */
export function every(ms: number, step: () => void): () => void {
  let handle: unknown;
  const next = () => {
    handle = timers.setTimeout(() => {
      step();
      next();
    }, ms);
  };
  next();
  return () => timers.clearTimeout(handle);
}

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789#%&';

/** `text` partly decoded: the first `progress` share of characters is final, the rest is noise. */
export function scrambleFrame(text: string, progress: number, random = Math.random): string {
  const settled = Math.floor(text.length * Math.min(Math.max(progress, 0), 1));
  return [...text]
    .map((char, index) =>
      index < settled || char === ' ' ? char : GLYPHS[Math.floor(random() * GLYPHS.length)],
    )
    .join('');
}

/** A copy of `list` with the item at `from` moved to `to`. Out of range moves change nothing. */
export function moveItem<T>(list: readonly T[], from: number, to: number): T[] {
  const next = [...list];
  if (from === to || from < 0 || to < 0 || from >= next.length || to >= next.length) return next;
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item as T);
  return next;
}

/** Position of an item of a radial menu, as multipliers of the radius. Starts at the top. */
export function orbitPoint(index: number, count: number): { x: number; y: number } {
  const angle = (index / Math.max(count, 1)) * Math.PI * 2 - Math.PI / 2;
  const round = (value: number) => Math.round(value * 1000) / 1000;
  return { x: round(Math.cos(angle)), y: round(Math.sin(angle)) };
}

export interface MotionItem {
  value: string;
  label: string;
  /** Short text or emoji shown as the item's picture. Decorative. */
  icon?: string;
}

export interface StackItem {
  value: string;
  title: string;
  description?: string;
}

/** Where an action of a radial menu writes its name: above only in the upper part of the orbit. */
export const orbitSide = (index: number, count: number): 'above' | 'below' =>
  orbitPoint(index, count).y < -0.5 ? 'above' : 'below';

/** `value` kept inside the range and snapped to the nearest step. */
export function snap(value: number, min: number, max: number, step: number): number {
  const stepped = min + Math.round((value - min) / (step || 1)) * (step || 1);
  return Math.min(Math.max(Number(stepped.toFixed(6)), min), max);
}

/** Sweep of a rotary control in degrees, centred on twelve o'clock. */
export const KNOB_SWEEP = 270;

export function knobAngle(value: number, min: number, max: number): number {
  const share = max > min ? (snap(value, min, max, (max - min) / 1000) - min) / (max - min) : 0;
  return share * KNOB_SWEEP - KNOB_SWEEP / 2;
}

/** The value a key press asks for, or `undefined` for keys a slider ignores. */
export function sliderKey(
  key: string,
  value: number,
  min: number,
  max: number,
  step: number,
): number | undefined {
  const moves: Record<string, number> = {
    ArrowUp: value + step,
    ArrowRight: value + step,
    ArrowDown: value - step,
    ArrowLeft: value - step,
    PageUp: value + step * 10,
    PageDown: value - step * 10,
    Home: min,
    End: max,
  };
  const next = moves[key];
  return next === undefined ? undefined : snap(next, min, max, step);
}

/** Where each particle of a burst flies to, in px, spread evenly around the origin. */
export function burstParticles(count: number, radius = 56): { x: number; y: number }[] {
  return Array.from({ length: count }, (_, index) => {
    const point = orbitPoint(index, count);
    const reach = radius * (index % 2 === 0 ? 1 : 0.65);
    return { x: Math.round(point.x * reach), y: Math.round(point.y * reach) };
  });
}

/** Which edges of a scrolling box still hide content. */
export function scrollEdges(box: {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
}): { start: boolean; end: boolean } {
  return {
    start: box.scrollTop > 1,
    end: box.scrollTop + box.clientHeight < box.scrollHeight - 1,
  };
}

export interface GalleryItem extends StackItem {
  /** Short text or emoji shown as the panel's picture. Decorative. */
  icon?: string;
}

export interface GridItem extends MotionItem {
  /** Name of the filter the item belongs to. */
  group: string;
}

/** 1 at the pointer, falling smoothly to 0 at `radius` px. */
export function proximity(distance: number, radius: number): number {
  const share = Math.max(0, 1 - distance / (radius || 1));
  return share * share;
}

/** How far a point is pushed away from the pointer: `(dx, dy)` goes from pointer to point. */
export function repel(
  dx: number,
  dy: number,
  radius: number,
  strength: number,
): { x: number; y: number } {
  const distance = Math.hypot(dx, dy);
  const push = proximity(distance, radius) * strength;
  if (!distance || !push) return { x: 0, y: 0 };
  return { x: (dx / distance) * push, y: (dy / distance) * push };
}

/** The index `step` places away, wrapping around a list of `count`. */
export const wrapIndex = (index: number, step: number, count: number): number =>
  count > 0 ? (((index + step) % count) + count) % count : 0;

/** `from` turned by the shortest way to a heading equal to `to` (degrees). */
export function shortestTurn(from: number, to: number): number {
  const delta = ((((to - from) % 360) + 540) % 360) - 180;
  return from + delta;
}

/** A fixed, scattered order for the cells of a dissolve: each rank 0..count-1 appears once. */
export function scatter(count: number): number[] {
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  let step = Math.max(1, Math.floor(count * 0.618));
  while (gcd(step, count) !== 1) step++;
  return Array.from({ length: count }, (_, index) => (index * step) % count);
}

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface FlipElement {
  dataset: Record<string, string | undefined>;
  style: { left: string; top: string; width: string; height: string };
  innerHTML: string;
  getBoundingClientRect(): Box;
  getAnimations?(): { cancel(): void }[];
  animate?(frames: object[], options: object): { onfinish: unknown; oncancel: unknown };
  closest: ElementLike['closest'];
  cloneNode(deep: boolean): unknown;
  setAttribute(name: string, value: string): void;
  removeAttribute(name: string): void;
  remove(): void;
}

/** A list whose pieces are its direct children with `data-value`. A real element satisfies it. */
export interface FlipList {
  children: ArrayLike<unknown>;
  getBoundingClientRect(): Box;
}

export interface FlipSnapshot {
  /** Room the list takes in the page, including a height change still in flight. */
  height: number;
  items: Map<string, Box & { node: unknown }>;
}

type StyleGlobal = { getComputedStyle?: (element: unknown) => { marginBottom: string } };

/** Strong ease-in-out: for things that are already on screen and travel. */
export const FLIP_EASING = 'cubic-bezier(0.65, 0, 0.35, 1)';
export const FLIP_MS = 500;
/** The cascade stops growing here, so long lists do not drag. */
const FLIP_STAGGER_STEPS = 8;

const flipChildren = (list: FlipList) => Array.from(list.children) as FlipElement[];

const boxIn = (element: FlipElement, origin: Box): Box => {
  const rect = element.getBoundingClientRect();
  return {
    left: rect.left - origin.left,
    top: rect.top - origin.top,
    width: rect.width,
    height: rect.height,
  };
};

/**
 * Where every piece is as seen now, including any movement in flight, so a change made half way
 * through starts from there. Take it before changing the DOM.
 */
export function flipSnapshot(list: FlipList): FlipSnapshot {
  const origin = list.getBoundingClientRect();
  const items: FlipSnapshot['items'] = new Map();
  for (const node of flipChildren(list)) {
    const value = node.dataset['value'];
    if (value !== undefined) items.set(value, { ...boxIn(node, origin), node });
  }
  const style = (globalThis as unknown as StyleGlobal).getComputedStyle?.(list);
  return { height: origin.height + (parseFloat(style?.marginBottom ?? '') || 0), items };
}

/**
 * Plays the change from `before` to the current DOM: pieces that stay travel and resize, new ones
 * grow in, removed ones shrink out (as hidden copies) and what follows the list moves along.
 * The pieces need `transform-origin: 0 0`.
 */
export function flipPlay(list: FlipList, before: FlipSnapshot, stagger = 40): void {
  const element = list as unknown as FlipElement & { appendChild(node: unknown): unknown };
  // Copies left by an earlier change go first: they carry no `data-value`.
  for (const node of flipChildren(list)) if (node.dataset['value'] === undefined) node.remove();
  const cells = flipChildren(list);
  if (typeof element.animate !== 'function' || !motionAllowed(element)) return;
  for (const node of [element, ...cells]) node.getAnimations?.().forEach((a) => a.cancel());

  const origin = list.getBoundingClientRect();
  const timing = { duration: FLIP_MS, easing: FLIP_EASING, fill: 'backwards' };
  const hidden = { opacity: 0, scale: '0.6', transformOrigin: '50% 50%' };
  const shown = { opacity: 1, scale: '1', transformOrigin: '50% 50%' };
  const ratio = (a: number, b: number) => (a && b ? a / b : 1);
  const stays = new Set<string>();

  cells.forEach((cell, index) => {
    const value = cell.dataset['value'] as string;
    const delay = Math.min(index, FLIP_STAGGER_STEPS) * stagger;
    const from = before.items.get(value);
    if (!from) {
      cell.animate?.([hidden, shown], { ...timing, delay });
      return;
    }
    stays.add(value);
    const to = boxIn(cell, origin);
    cell.animate?.(
      [
        {
          translate: `${from.left - to.left}px ${from.top - to.top}px`,
          scale: `${ratio(from.width, to.width)} ${ratio(from.height, to.height)}`,
        },
        { translate: '0px 0px', scale: '1 1' },
      ],
      { ...timing, delay },
    );
  });

  for (const [value, from] of before.items) {
    if (stays.has(value)) continue;
    const source = from.node as FlipElement;
    const copy = source.cloneNode(false) as FlipElement;
    copy.innerHTML = source.innerHTML;
    copy.removeAttribute('data-value');
    copy.setAttribute('data-leaving', '');
    copy.setAttribute('aria-hidden', 'true');
    Object.assign(copy.style, {
      left: `${from.left}px`,
      top: `${from.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
    });
    element.appendChild(copy);
    const exit = copy.animate?.([shown, hidden], {
      duration: FLIP_MS / 2,
      easing: FLIP_EASING,
      fill: 'forwards',
    });
    if (exit) exit.onfinish = exit.oncancel = () => copy.remove();
    else copy.remove();
  }

  if (before.height !== origin.height) {
    // The margin, not the height: resizing the grid itself would squash its rows on the way.
    const room = `${before.height - origin.height}px`;
    // As long as the last piece of the cascade, so none is left outside the room.
    const duration =
      FLIP_MS + Math.min(Math.max(cells.length - 1, 0), FLIP_STAGGER_STEPS) * stagger;
    element.animate([{ marginBottom: room }, { marginBottom: '0px' }], { ...timing, duration });
  }
}

/** Distance in px, or speed in px/ms, past which a dragged card leaves the top of its deck. */
export const DECK_DISTANCE = 80;
export const DECK_VELOCITY = 0.5;

/** Whether a released drag sends the card to the back: far enough, or a quick flick. */
export function deckRelease(dx: number, dy: number, ms: number): boolean {
  const distance = Math.hypot(dx, dy);
  const flick = distance > 12 && distance / Math.max(ms, 1) > DECK_VELOCITY;
  return distance >= DECK_DISTANCE || flick;
}

interface DragElement {
  dataset: Record<string, string | undefined>;
  style: { translate: string };
  offsetLeft: number;
  offsetTop: number;
  offsetWidth: number;
  offsetHeight: number;
  getBoundingClientRect(): Box;
  getAnimations?(): { cancel(): void }[];
  animate?(frames: object[], options: object): unknown;
  closest: ElementLike['closest'];
}

interface PointerLike {
  pointerId: number;
  button: number;
  clientX: number;
  clientY: number;
}

type EventGlobal = {
  addEventListener(type: string, listener: (event: PointerLike) => void): void;
  removeEventListener(type: string, listener: (event: PointerLike) => void): void;
  document?: { activeElement: unknown };
};

/** Pointer travel, in px, before a press counts as a drag instead of a click. */
const DRAG_THRESHOLD = 6;

/** A copy of `list` with the items at `a` and `b` exchanged. Unknown indexes change nothing. */
export function swapItems<T>(list: readonly T[], a: number, b: number): T[] {
  const next = [...list];
  if (a < 0 || b < 0 || a >= next.length || b >= next.length) return next;
  [next[a], next[b]] = [next[b] as T, next[a] as T];
  return next;
}

export interface SwapOptions {
  /** The list: positioned, with one child per piece, each carrying `data-value`. */
  list(): FlipList | null | undefined;
  /** Exchanges two pieces in the data. Call `rendered` once the DOM shows it. */
  swap(a: string, b: string): void;
}

/**
 * Drag a piece onto another to exchange them. The held piece follows the pointer; the one it
 * displaces travels to the freed slot. Listens on the window, so reordering the DOM is safe.
 */
export function createSwap(options: SwapOptions) {
  const host = globalThis as unknown as EventGlobal;
  let held: { value: string; id: number; x: number; y: number; dx: number; dy: number } | undefined;
  let pointer = { x: 0, y: 0 };
  let dragging = false;
  let dragged = false;
  let before: FlipSnapshot | undefined;
  let refocus: { focus(): void } | undefined;

  const pieces = () => {
    const list = options.list();
    return list ? (Array.from(list.children) as DragElement[]) : [];
  };
  const find = (value: string) => pieces().find((piece) => piece.dataset['value'] === value);

  /** Keeps the held piece under the pointer, wherever its slot is now. */
  const follow = () => {
    const list = options.list();
    const piece = held && find(held.value);
    if (!list || !held || !piece || !dragging) return;
    const origin = list.getBoundingClientRect();
    const x = pointer.x - origin.left - held.dx - piece.offsetLeft;
    const y = pointer.y - origin.top - held.dy - piece.offsetTop;
    piece.style.translate = `${x}px ${y}px`;
  };

  /** The piece whose slot (its layout box, ignoring movement) holds the pointer. */
  const under = (skip: string) => {
    const origin = options.list()?.getBoundingClientRect();
    if (!origin) return undefined;
    const x = pointer.x - origin.left;
    const y = pointer.y - origin.top;
    return pieces().find(
      (piece) =>
        piece.dataset['value'] !== skip &&
        x >= piece.offsetLeft &&
        x <= piece.offsetLeft + piece.offsetWidth &&
        y >= piece.offsetTop &&
        y <= piece.offsetTop + piece.offsetHeight,
    )?.dataset['value'];
  };

  const exchange = (a: string, b: string) => {
    const list = options.list();
    if (list) before = flipSnapshot(list);
    options.swap(a, b);
  };

  const move = (event: PointerLike) => {
    if (!held || event.pointerId !== held.id) return;
    pointer = { x: event.clientX, y: event.clientY };
    if (!dragging) {
      if (Math.hypot(pointer.x - held.x, pointer.y - held.y) < DRAG_THRESHOLD) return;
      dragging = dragged = true;
      const piece = find(held.value);
      piece?.getAnimations?.().forEach((animation) => animation.cancel());
      if (piece) piece.dataset['dragging'] = '';
    }
    follow();
    // While a swap waits to be rendered the slots are stale.
    const target = before ? undefined : under(held.value);
    if (target !== undefined) exchange(held.value, target);
  };

  const stop = () => {
    host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerup', end);
    host.removeEventListener('pointercancel', end);
  };

  function end(event: PointerLike) {
    if (!held || event.pointerId !== held.id) return;
    const piece = find(held.value);
    stop();
    held = undefined;
    if (!dragging || !piece) return;
    dragging = false;
    const from = piece.style.translate;
    piece.style.translate = '';
    delete piece.dataset['dragging'];
    if (from && motionAllowed(piece)) {
      piece.animate?.([{ translate: from }, { translate: '0px 0px' }], {
        duration: 300,
        easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      });
    }
  }

  return {
    press(value: string, event: PointerLike) {
      dragged = false;
      const piece = find(value);
      if (held || event.button !== 0 || !piece) return;
      const rect = piece.getBoundingClientRect();
      held = {
        value,
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        dx: event.clientX - rect.left,
        dy: event.clientY - rect.top,
      };
      host.addEventListener('pointermove', move);
      host.addEventListener('pointerup', end);
      host.addEventListener('pointercancel', end);
    },
    /** Whether this click only ends a drag. Keyboard clicks (`detail` 0) never do. */
    wasDrag(detail: number) {
      const result = dragged && detail > 0;
      dragged = false;
      return result;
    },
    /** Exchange without dragging; keeps the focus, which moving DOM nodes would drop. */
    exchange(a: string, b: string) {
      refocus = host.document?.activeElement as { focus(): void } | undefined;
      exchange(a, b);
    },
    /** Call after the DOM shows a swap: plays the travel of everything but the held piece. */
    rendered() {
      const previous = before;
      before = undefined;
      refocus?.focus();
      refocus = undefined;
      if (!previous) return;
      const origin = options.list()?.getBoundingClientRect();
      for (const piece of pieces()) {
        const value = piece.dataset['value'] as string;
        if (dragging && value === held?.value) continue;
        const from = previous.items.get(value);
        if (!from || !origin || !motionAllowed(piece)) continue;
        piece.getAnimations?.().forEach((animation) => animation.cancel());
        const rect = piece.getBoundingClientRect();
        const x = from.left - (rect.left - origin.left);
        const y = from.top - (rect.top - origin.top);
        if (!x && !y) continue;
        piece.animate?.([{ translate: `${x}px ${y}px` }, { translate: '0px 0px' }], {
          duration: 350,
          easing: FLIP_EASING,
        });
      }
      follow();
    },
    destroy: stop,
  };
}

interface StackedCard {
  offsetTop: number;
  offsetHeight: number;
  style: { setProperty(name: string, value: string): void };
}

/**
 * Writes on each card of a sticky pile `--_covered`: how many later cards sit on top of it,
 * fractions included, so it can recede as they arrive. `peek` is what stays visible of each.
 */
export function stackCovered(cards: ArrayLike<unknown>, peek = 12): void {
  const list = Array.from(cards) as StackedCard[];
  list.forEach((card, index) => {
    let covered = 0;
    for (const later of list.slice(index + 1)) {
      const gone = 1 - (later.offsetTop - card.offsetTop - peek) / (card.offsetHeight || 1);
      covered += Math.min(Math.max(gone, 0), 1);
    }
    card.style.setProperty('--_covered', String(Math.round(covered * 1000) / 1000));
  });
}

/** The `clip-path` keyframes that grow a full-size panel out of `card`, both inside `root`. */
export function expandFrames(root: Box, card: Box): { clipPath: string }[] {
  const top = card.top - root.top;
  const left = card.left - root.left;
  const right = root.width - left - card.width;
  const bottom = root.height - top - card.height;
  return [
    { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 12px)` },
    { clipPath: 'inset(0px 0px 0px 0px round 12px)' },
  ];
}

const FLAPS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
/** How many flaps a character turns through at most, so long jumps stay short. */
const FLAP_STEPS = 8;

/** The character a split-flap cell shows after `current` on its way to `target`. */
export function flapNext(current: string, target: string): string {
  const goal = FLAPS.indexOf(target);
  const at = FLAPS.indexOf(current);
  if (current === target || goal < 0 || at < 0) return target;
  const distance = (goal - at + FLAPS.length) % FLAPS.length;
  const step = distance > FLAP_STEPS ? distance - FLAP_STEPS + 1 : 1;
  return FLAPS[(at + step) % FLAPS.length] as string;
}

/** Height of one row of a beam link, in the units of its drawing. */
export const BEAM_ROW = 48;

/** The curve from the middle of row `index` (left edge) to the hub (right edge, centred). */
export function beamPath(index: number, count: number): string {
  const from = (index + 0.5) * BEAM_ROW;
  const to = (count * BEAM_ROW) / 2;
  return `M0 ${from} C55 ${from} 45 ${to} 100 ${to}`;
}

export interface StatItem extends StackItem {
  /** A figure shown large: what this view counts. */
  stat?: string;
}

export interface BookingDay {
  value: string;
  /** Short name of the day, e.g. "Mon". */
  weekday: string;
  /** Day of the month. */
  label: string;
  /** Hours that can be chosen. */
  times: string[];
}

interface QueryRoot {
  querySelectorAll(selector: string): ArrayLike<unknown>;
}

/** Where every `[data-travel]` piece inside `root` is now. Take it before moving them. */
export function travelSnapshot(root: unknown): Map<string, Box> {
  const found = new Map<string, Box>();
  for (const node of Array.from((root as QueryRoot).querySelectorAll('[data-travel]'))) {
    const element = node as DragElement;
    found.set(element.dataset['travel'] as string, element.getBoundingClientRect());
  }
  return found;
}

/**
 * Plays each `[data-travel]` piece from where it was in `before`, even if it is now a new node in
 * another list: the shared name is what keeps its identity.
 */
export function travelPlay(root: unknown, before: Map<string, Box>): void {
  for (const node of Array.from((root as QueryRoot).querySelectorAll('[data-travel]'))) {
    const element = node as DragElement;
    const from = before.get(element.dataset['travel'] as string);
    if (!from || !element.animate || !motionAllowed(element)) continue;
    element.getAnimations?.().forEach((animation) => animation.cancel());
    const to = element.getBoundingClientRect();
    const x = from.left - to.left;
    const y = from.top - to.top;
    if (!x && !y) continue;
    element.animate([{ translate: `${x}px ${y}px` }, { translate: '0px 0px' }], {
      duration: 450,
      easing: 'cubic-bezier(0.3, 1.25, 0.5, 1)',
    });
  }
}

/** Keyframes of a hop from one box to the middle of another, rising on the way. */
export function arcFrames(from: Box, to: Box, lift = 40): object[] {
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);
  return [
    { translate: '0px 0px', scale: '1', opacity: 1 },
    { translate: `${x / 2}px ${Math.min(y / 2, 0) - lift}px`, scale: '0.85', offset: 0.5 },
    { translate: `${x}px ${y}px`, scale: '0.3', opacity: 0.4 },
  ];
}

interface FlyNode {
  style: Record<string, string>;
  closest: ElementLike['closest'];
  getBoundingClientRect(): Box;
  cloneNode(deep: boolean): unknown;
  setAttribute(name: string, value: string): void;
  appendChild(node: unknown): unknown;
  animate?(frames: object[], options: object): { onfinish: unknown; oncancel: unknown };
  remove(): void;
}

/** Sends a hidden copy of `from` flying to `to`, inside the positioned `root`. */
export function flyTo(root: unknown, from: unknown, to: unknown, delay = 0): void {
  const host = root as FlyNode;
  const source = from as FlyNode;
  if (!host.animate || !motionAllowed(host)) return;
  const origin = host.getBoundingClientRect();
  const start = source.getBoundingClientRect();
  const copy = source.cloneNode(true) as FlyNode;
  copy.setAttribute('aria-hidden', 'true');
  copy.setAttribute('data-flying', '');
  copy.setAttribute('tabindex', '-1');
  Object.assign(copy.style, {
    position: 'absolute',
    left: `${start.left - origin.left}px`,
    top: `${start.top - origin.top}px`,
    width: `${start.width}px`,
    height: `${start.height}px`,
    margin: '0',
    pointerEvents: 'none',
  });
  host.appendChild(copy);
  const flight = copy.animate?.(arcFrames(start, (to as FlyNode).getBoundingClientRect()), {
    duration: 650,
    delay,
    easing: 'cubic-bezier(0.3, 0.1, 0.6, 1)',
    fill: 'both',
  });
  if (flight) flight.onfinish = flight.oncancel = () => copy.remove();
  else copy.remove();
}

/** Signed steps from `active` to `index` going the short way round a ring of `count`. */
export function ringOffset(index: number, active: number, count: number): number {
  const forward = wrapIndex(index, -active, count);
  return forward > count / 2 ? forward - count : forward;
}

/** Runs `run` once calls stop arriving for `ms`: the end of a scroll, without `scrollend`. */
export function settle(ms = 120): (run: () => void) => void {
  let handle: unknown;
  return (run) => {
    timers.clearTimeout(handle);
    handle = timers.setTimeout(run, ms);
  };
}

interface Capturing {
  setPointerCapture?(id: number): void;
}

/** Keeps a swipe's release on `target` even if the pointer leaves it. Not before it moves: a
 * captured press would swallow the click of what is inside. */
export function holdSwipe(target: unknown, dx: number, id: number): void {
  if (Math.abs(dx) > 8) (target as Capturing).setPointerCapture?.(id);
}

/** The slide step a horizontal swipe asks for: 1 next, -1 previous, 0 none. */
export function swipeStep(dx: number, ms: number): -1 | 0 | 1 {
  const far = Math.abs(dx) >= 50;
  const flick = Math.abs(dx) > 12 && Math.abs(dx) / Math.max(ms, 1) > DECK_VELOCITY;
  if (!far && !flick) return 0;
  return dx < 0 ? 1 : -1;
}

interface Snapping {
  scrollLeft: number;
  clientWidth: number;
  scrollWidth: number;
  children: ArrayLike<unknown>;
}
type Slide = { offsetLeft: number; offsetWidth: number };

/** The `scrollLeft` that centres slide `index` of a scrolling list. */
export function slideLeft(list: unknown, index: number): number {
  const box = list as Snapping;
  const slide = Array.from(box.children)[index] as Slide | undefined;
  if (!slide) return 0;
  const left = slide.offsetLeft - (box.clientWidth - slide.offsetWidth) / 2;
  return Math.min(Math.max(left, 0), Math.max(box.scrollWidth - box.clientWidth, 0));
}

/** The slide a scrolling list is resting on. */
export function nearestSlide(list: unknown): number {
  const box = list as Snapping;
  const distances = Array.from(box.children).map((_, index) =>
    Math.abs(slideLeft(list, index) - box.scrollLeft),
  );
  return Math.max(distances.indexOf(Math.min(...distances)), 0);
}

export function formatPrice(value: number, currency: string, locale?: string): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
}
