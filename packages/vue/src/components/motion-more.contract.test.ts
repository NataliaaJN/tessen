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
import type { Component } from 'vue';
import { describe, it } from 'vitest';
import { vueAdapter, type VueAdapterOptions } from '../../test/adapter.ts';
import {
  THighlight,
  TShimmerText,
  TTextSwap,
  TTypewriter,
  TScrambleText,
  TMarquee,
  TMagnetic,
  TCompareSlider,
  TFlipCard,
  TVeil,
  TGlideNav,
  TDock,
  TCardStack,
  TMorphIsland,
  TOrbitMenu,
  TSortableList,
  TStatusButton,
} from '../index.ts';

const cases: [Parameters<typeof runContract>[0], Component, VueAdapterOptions][] = [
  [highlightContract, THighlight, {}],
  [shimmerTextContract, TShimmerText, {}],
  [
    textSwapContract,
    TTextSwap,
    { labelAs: 'none', props: { words: ['faster', 'calmer', 'clearer'] } },
  ],
  [
    typewriterContract,
    TTypewriter,
    { labelAs: 'none', props: { text: 'Give an idea some room.' } },
  ],
  [scrambleTextContract, TScrambleText, { labelAs: 'none', props: { text: 'ACCESS GRANTED' } }],
  [
    marqueeContract,
    TMarquee,
    { labelAs: 'none', slots: { default: 'Vue · React · Tokens · Themes · Motion' } },
  ],
  [magneticContract, TMagnetic, { labelAs: 'none', slots: { default: 'Come closer' } }],
  [
    compareSliderContract,
    TCompareSlider,
    { labelAs: 'none', slots: { before: 'Sketch', after: 'Final' } },
  ],
  [flipCardContract, TFlipCard, { labelAs: 'none', slots: { front: 'Front', back: 'Back' } }],
  [veilContract, TVeil, { labelAs: 'none', slots: { default: 'A draft that is not ready yet.' } }],
  [
    glideNavContract,
    TGlideNav,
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
    TDock,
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
    TCardStack,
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
    TMorphIsland,
    {
      labelAs: 'none',
      slots: { default: 'Pick a tool without losing your place.' },
      props: { label: 'Everything starts here' },
    },
  ],
  [
    orbitMenuContract,
    TOrbitMenu,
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
    TSortableList,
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
  [statusButtonContract, TStatusButton, { labelAs: 'none', slots: { default: 'Publish' } }],
];

for (const [contract, component, options] of cases) {
  runContract(contract, vueAdapter('Vue (VTU)', component, options));

  describe(`${contract.name} · axe`, () => {
    it('has no violations', async () => {
      const mounted = vueAdapter('axe', component, options).mount(contract.cases[0]?.props ?? {});
      await expectNoA11yViolations(mounted.root);
      mounted.unmount();
    });
  });
}
