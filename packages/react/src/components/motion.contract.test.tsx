import { expectNoA11yViolations, runContract } from '@tessen-ui/contract-runner';
import {
  revealContract,
  textRevealContract,
  countUpContract,
  spotlightCardContract,
  holdButtonContract,
} from '@tessen-ui/core';
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { reactAdapter } from '../../test/adapter.tsx';
import { CountUp, HoldButton, Reveal, SpotlightCard, TextReveal } from '../index.ts';

runContract(revealContract, reactAdapter('React (RTL)', Reveal));
runContract(textRevealContract, reactAdapter('React (RTL)', TextReveal, { labelAs: 'none' }));
runContract(countUpContract, reactAdapter('React (RTL)', CountUp, { labelAs: 'none' }));
runContract(spotlightCardContract, reactAdapter('React (RTL)', SpotlightCard));
runContract(holdButtonContract, reactAdapter('React (RTL)', HoldButton));

describe('motion components · axe', () => {
  it.each([
    ['Reveal', <Reveal>x</Reveal>],
    ['TextReveal', <TextReveal text="Less but better" />],
    ['CountUp', <CountUp value={12} />],
    ['SpotlightCard', <SpotlightCard>x</SpotlightCard>],
    ['HoldButton', <HoldButton>x</HoldButton>],
  ])('%s has no violations', async (_name, element) => {
    const { container, unmount } = render(element);
    await expectNoA11yViolations(container);
    unmount();
  });
});

describe('HoldButton · confirm', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('confirms after holding the keyboard, not on release before time', () => {
    const onConfirm = vi.fn();
    const { getByRole, unmount } = render(
      <HoldButton duration={500} onConfirm={onConfirm}>
        Delete
      </HoldButton>,
    );
    const button = getByRole('button');
    fireEvent.keyDown(button, { key: 'Enter' });
    act(() => void vi.advanceTimersByTime(200));
    fireEvent.keyUp(button, { key: 'Enter' });
    act(() => void vi.advanceTimersByTime(1000));
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.keyDown(button, { key: ' ' });
    act(() => void vi.advanceTimersByTime(500));
    expect(onConfirm).toHaveBeenCalledOnce();
    unmount();
  });
});
