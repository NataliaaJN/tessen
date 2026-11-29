import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  countUpValue,
  createHold,
  HOLD_ARMED_MS,
  burstParticles,
  HOLD_DONE_MS,
  proximity,
  repel,
  scatter,
  shortestTurn,
  wrapIndex,
  knobAngle,
  scrollEdges,
  sliderKey,
  snap,
  moveItem,
  orbitPoint,
  scrambleFrame,
  pointerOffset,
  splitWords,
  type HoldState,
} from '../src/motion.ts';

describe('motion helpers', () => {
  it('counts from one value to the other and clamps progress', () => {
    expect(countUpValue(0, 100, -1)).toBe(0);
    expect(countUpValue(0, 100, 0.5)).toBeCloseTo(93.75);
    expect(countUpValue(0, 100, 2)).toBe(100);
  });

  it('splits words and ignores extra spaces', () => {
    expect(splitWords('  a   b ')).toEqual(['a', 'b']);
  });

  it('locates the pointer relative to the centre', () => {
    const rect = { left: 10, top: 10, width: 100, height: 50 };
    expect(pointerOffset(rect, 110, 35)).toEqual({ x: 100, y: 25, dx: 1, dy: 0 });
  });
});

describe('createHold', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  function setup() {
    const states: HoldState[] = [];
    const onConfirm = vi.fn();
    const hold = createHold({ duration: () => 1000, onState: (s) => states.push(s), onConfirm });
    return { hold, states, onConfirm };
  }

  it('confirms only when held for the whole duration', () => {
    const { hold, states, onConfirm } = setup();
    hold.press();
    vi.advanceTimersByTime(999);
    hold.release();
    vi.advanceTimersByTime(5000);
    expect(onConfirm).not.toHaveBeenCalled();
    hold.press();
    vi.advanceTimersByTime(1000);
    expect(onConfirm).toHaveBeenCalledOnce();
    vi.advanceTimersByTime(HOLD_DONE_MS);
    expect(states).toEqual(['holding', 'idle', 'holding', 'done', 'idle']);
  });

  it('confirms an activation without a hold on the second try, within the window', () => {
    const { hold, onConfirm } = setup();
    hold.activate();
    vi.advanceTimersByTime(HOLD_ARMED_MS);
    hold.activate();
    expect(onConfirm).not.toHaveBeenCalled();
    hold.activate();
    expect(onConfirm).toHaveBeenCalledOnce();
  });
});

describe('list and text helpers', () => {
  it('decodes text from the start and keeps spaces', () => {
    expect(scrambleFrame('ab cd', 1)).toBe('ab cd');
    expect(scrambleFrame('ab cd', 0.5, () => 0)).toBe('ab AA');
  });

  it('moves an item without touching the original', () => {
    const list = ['a', 'b', 'c'];
    expect(moveItem(list, 0, 2)).toEqual(['b', 'c', 'a']);
    expect(moveItem(list, 0, 9)).toEqual(list);
    expect(list).toEqual(['a', 'b', 'c']);
  });

  it('spreads orbit items around the circle from the top', () => {
    expect(orbitPoint(0, 4)).toEqual({ x: 0, y: -1 });
    expect(orbitPoint(1, 4)).toEqual({ x: 1, y: 0 });
  });
});

describe('control helpers', () => {
  it('snaps to the step and stays in range', () => {
    expect(snap(7.4, 0, 10, 5)).toBe(5);
    expect(snap(42, 0, 10, 1)).toBe(10);
  });

  it('turns slider keys into values', () => {
    expect(sliderKey('ArrowUp', 5, 0, 10, 1)).toBe(6);
    expect(sliderKey('End', 5, 0, 10, 1)).toBe(10);
    expect(sliderKey('a', 5, 0, 10, 1)).toBeUndefined();
  });

  it('centres the knob sweep on the middle value', () => {
    expect(knobAngle(50, 0, 100)).toBe(0);
    expect(knobAngle(0, 0, 100)).toBe(-135);
  });

  it('reports the edges that hide content', () => {
    expect(scrollEdges({ scrollTop: 0, scrollHeight: 200, clientHeight: 100 })).toEqual({
      start: false,
      end: true,
    });
    expect(burstParticles(4, 10)[0]).toEqual({ x: 0, y: -10 });
  });
});

describe('pointer and layout helpers', () => {
  it('pushes away from the pointer and fades with distance', () => {
    expect(repel(10, 0, 20, 8)).toEqual({ x: 2, y: 0 });
    expect(repel(30, 0, 20, 8)).toEqual({ x: 0, y: 0 });
    expect(proximity(0, 50)).toBe(1);
  });

  it('wraps indexes and turns the short way', () => {
    expect(wrapIndex(0, -1, 4)).toBe(3);
    expect(shortestTurn(0, 270)).toBe(-90);
    expect(shortestTurn(350, 10)).toBe(370);
  });

  it('scatters every cell exactly once', () => {
    expect([...scatter(48)].sort((a, b) => a - b)).toEqual(Array.from({ length: 48 }, (_, i) => i));
  });
});
