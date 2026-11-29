import { expectNoA11yViolations, runContract } from '@tessen-ui/contract-runner';
import {
  revealContract,
  textRevealContract,
  countUpContract,
  spotlightCardContract,
  holdButtonContract,
} from '@tessen-ui/core';
import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { vueAdapter } from '../../test/adapter.ts';
import { TCountUp, THoldButton, TReveal, TSpotlightCard, TTextReveal } from '../index.ts';

runContract(revealContract, vueAdapter('Vue (VTU)', TReveal));
runContract(textRevealContract, vueAdapter('Vue (VTU)', TTextReveal, { labelAs: 'none' }));
runContract(countUpContract, vueAdapter('Vue (VTU)', TCountUp, { labelAs: 'none' }));
runContract(spotlightCardContract, vueAdapter('Vue (VTU)', TSpotlightCard));
runContract(holdButtonContract, vueAdapter('Vue (VTU)', THoldButton));

describe('motion components · axe', () => {
  it.each([
    ['TReveal', TReveal, {}],
    ['TTextReveal', TTextReveal, { text: 'Less but better' }],
    ['TCountUp', TCountUp, { value: 12 }],
    ['TSpotlightCard', TSpotlightCard, {}],
    ['THoldButton', THoldButton, {}],
  ])('%s has no violations', async (_name, component, props) => {
    const wrapper = mount(component as never, {
      props: props as never,
      slots: { default: 'x' },
      attachTo: document.body,
    });
    await expectNoA11yViolations(wrapper.element as Element);
    wrapper.unmount();
  });
});

describe('THoldButton · confirm', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('confirms after holding the keyboard, not on release before time', async () => {
    const wrapper = mount(THoldButton, { props: { duration: 500 } });
    await wrapper.trigger('keydown', { key: 'Enter' });
    vi.advanceTimersByTime(200);
    await wrapper.trigger('keyup', { key: 'Enter' });
    vi.advanceTimersByTime(1000);
    expect(wrapper.emitted('confirm')).toBeUndefined();
    await wrapper.trigger('keydown', { key: ' ' });
    vi.advanceTimersByTime(500);
    expect(wrapper.emitted('confirm')).toHaveLength(1);
    wrapper.unmount();
  });
});
