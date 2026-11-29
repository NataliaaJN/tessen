import { expectNoA11yViolations, runContract } from '@tessen-ui/contract-runner';
import {
  highlightContract,
  shimmerTextContract,
  textSwapContract,
  typewriterContract,
  scrambleTextContract,
  marqueeContract,
  magneticContract,
  compareSliderContract,
  flipCardContract,
  veilContract,
  glideNavContract,
  dockContract,
  cardStackContract,
  morphIslandContract,
  orbitMenuContract,
  sortableListContract,
  statusButtonContract,
} from '@tessen-ui/core';
import type { ComponentType } from 'react';
import { render } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { reactAdapter, type ReactAdapterOptions } from '../../test/adapter.tsx';
import {
  Highlight,
  ShimmerText,
  TextSwap,
  Typewriter,
  ScrambleText,
  Marquee,
  Magnetic,
  CompareSlider,
  FlipCard,
  Veil,
  GlideNav,
  Dock,
  CardStack,
  MorphIsland,
  OrbitMenu,
  SortableList,
  StatusButton,
} from '../index.ts';

const cases: [Parameters<typeof runContract>[0], unknown, ReactAdapterOptions][] = [
  [highlightContract, Highlight, {}],
  [shimmerTextContract, ShimmerText, {}],
  [
    textSwapContract,
    TextSwap,
    { labelAs: 'none', props: { words: ['faster', 'calmer', 'clearer'] } },
  ],
  [typewriterContract, Typewriter, { labelAs: 'none', props: { text: 'Give an idea some room.' } }],
  [scrambleTextContract, ScrambleText, { labelAs: 'none', props: { text: 'ACCESS GRANTED' } }],
  [
    marqueeContract,
    Marquee,
    { labelAs: 'none', props: { children: 'Vue · React · Tokens · Themes · Motion' } },
  ],
  [magneticContract, Magnetic, { labelAs: 'none', props: { children: 'Come closer' } }],
  [
    compareSliderContract,
    CompareSlider,
    { labelAs: 'none', props: { before: 'Sketch', after: 'Final' } },
  ],
  [flipCardContract, FlipCard, { labelAs: 'none', props: { front: 'Front', back: 'Back' } }],
  [veilContract, Veil, { labelAs: 'none', props: { children: 'A draft that is not ready yet.' } }],
  [
    glideNavContract,
    GlideNav,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'ideas', label: 'Ideas' },
          { value: 'doing', label: 'In progress' },
          { value: 'done', label: 'Done' },
        ],
      },
    },
  ],
  [
    dockContract,
    Dock,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'draw', label: 'Draw', icon: '✏️' },
          { value: 'save', label: 'Save', icon: '💾' },
          { value: 'color', label: 'Color', icon: '🎨' },
        ],
      },
    },
  ],
  [
    cardStackContract,
    CardStack,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'cover', title: 'New cover proposal', description: '1 min ago' },
          { value: 'type', title: 'Comments on the type', description: '2 min ago' },
          { value: 'ready', title: 'The review is ready', description: '3 min ago' },
        ],
      },
    },
  ],
  [
    morphIslandContract,
    MorphIsland,
    {
      labelAs: 'none',
      props: {
        label: 'Everything starts here',
        children: 'Pick a tool without losing your place.',
      },
    },
  ],
  [
    orbitMenuContract,
    OrbitMenu,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'draw', label: 'Draw', icon: '✏️' },
          { value: 'save', label: 'Save', icon: '💾' },
          { value: 'color', label: 'Color', icon: '🎨' },
        ],
      },
    },
  ],
  [
    sortableListContract,
    SortableList,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'design', label: 'Design' },
          { value: 'build', label: 'Build' },
          { value: 'review', label: 'Review' },
        ],
      },
    },
  ],
  [statusButtonContract, StatusButton, { labelAs: 'none', props: { children: 'Publish' } }],
];

for (const [contract, component, options] of cases) {
  const adapter = reactAdapter('React (RTL)', component as ComponentType<never>, options);
  runContract(contract, adapter);

  describe(`${contract.name} · axe`, () => {
    it('has no violations', async () => {
      const mounted = adapter.mount(contract.cases[0]?.props ?? {});
      await expectNoA11yViolations(mounted.root);
      mounted.unmount();
    });
  });
}

describe('inert content', () => {
  it('is really inert while hidden, and not once shown', async () => {
    const { container, getByRole, unmount } = render(
      <Veil revealLabel="Show">
        <a href="#x">link</a>
      </Veil>,
    );
    const content = container.querySelector('.t-veil__content')!;
    expect(content.hasAttribute('inert')).toBe(true);
    await userEvent.click(getByRole('button'));
    expect(content.hasAttribute('inert')).toBe(false);
    unmount();
  });
});
