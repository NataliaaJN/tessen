import { expectNoA11yViolations, runContract } from '@tessen-ui/contract-runner';
import {
  textRepelContract,
  weightWaveContract,
  rollTextContract,
  pointerTrailContract,
  logoCarouselContract,
  preloaderContract,
  flipGridContract,
  cardDeckContract,
  beamLinkContract,
  splitFlapContract,
  accordionGalleryContract,
  expandingCardsContract,
  stackingCardsContract,
  swapGridContract,
  floatingMenuContract,
  underlayNavContract,
  slideshowContract,
  splitRevealContract,
  pixelRevealContract,
  radialGalleryContract,
} from '@tessen-ui/core';
import type { ComponentType } from 'react';
import { describe, it } from 'vitest';
import { reactAdapter, type ReactAdapterOptions } from '../../test/adapter.tsx';
import {
  TextRepel,
  WeightWave,
  RollText,
  PointerTrail,
  LogoCarousel,
  Preloader,
  FlipGrid,
  CardDeck,
  BeamLink,
  SplitFlap,
  AccordionGallery,
  ExpandingCards,
  StackingCards,
  SwapGrid,
  FloatingMenu,
  UnderlayNav,
  Slideshow,
  SplitReveal,
  PixelReveal,
  RadialGallery,
} from '../index.ts';

const cases: [Parameters<typeof runContract>[0], unknown, ReactAdapterOptions][] = [
  [textRepelContract, TextRepel, { labelAs: 'none', props: { text: 'Keep your distance' } }],
  [weightWaveContract, WeightWave, { labelAs: 'none', props: { text: 'Feel the weight' } }],
  [rollTextContract, RollText, { labelAs: 'none', props: { text: 'Explore' } }],
  [
    pointerTrailContract,
    PointerTrail,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
          { value: 'ship', label: 'Ship', icon: '📦' },
        ],
        children: 'Move across this area',
      },
    },
  ],
  [
    logoCarouselContract,
    LogoCarousel,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'vue', label: 'Vue' },
          { value: 'react', label: 'React' },
          { value: 'tokens', label: 'Tokens' },
          { value: 'themes', label: 'Themes' },
          { value: 'motion', label: 'Motion' },
          { value: 'access', label: 'Access' },
        ],
      },
    },
  ],
  [
    preloaderContract,
    Preloader,
    {
      labelAs: 'none',
      props: { progress: 40, label: 'Loading', children: 'Your workspace is ready' },
    },
  ],
  [
    cardDeckContract,
    CardDeck,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'one', title: 'One' },
          { value: 'two', title: 'Two' },
          { value: 'three', title: 'Three' },
        ],
      },
    },
  ],
  [
    swapGridContract,
    SwapGrid,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'one', label: 'One' },
          { value: 'two', label: 'Two' },
          { value: 'three', label: 'Three' },
        ],
      },
    },
  ],
  [
    stackingCardsContract,
    StackingCards,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'one', title: 'One' },
          { value: 'two', title: 'Two' },
          { value: 'three', title: 'Three' },
        ],
      },
    },
  ],
  [
    expandingCardsContract,
    ExpandingCards,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'one', title: 'One' },
          { value: 'two', title: 'Two' },
          { value: 'three', title: 'Three' },
        ],
      },
    },
  ],
  [
    accordionGalleryContract,
    AccordionGallery,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'one', title: 'One' },
          { value: 'two', title: 'Two' },
          { value: 'three', title: 'Three' },
        ],
      },
    },
  ],
  [splitFlapContract, SplitFlap, { labelAs: 'none', props: { text: 'Gate 12' } }],
  [
    beamLinkContract,
    BeamLink,
    {
      labelAs: 'none',
      props: {
        hub: 'Hub',
        items: [
          { value: 'one', label: 'One' },
          { value: 'two', label: 'Two' },
          { value: 'three', label: 'Three' },
        ],
      },
    },
  ],
  [
    flipGridContract,
    FlipGrid,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'paper', label: 'Paper', group: 'Matter' },
          { value: 'glass', label: 'Glass', group: 'Matter' },
          { value: 'grid', label: 'Grid', group: 'Form' },
          { value: 'type', label: 'Type', group: 'Form' },
        ],
      },
    },
  ],
  [
    floatingMenuContract,
    FloatingMenu,
    {
      labelAs: 'none',
      props: {
        label: 'Menu',
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
          { value: 'ship', label: 'Ship', icon: '📦' },
        ],
      },
    },
  ],
  [
    underlayNavContract,
    UnderlayNav,
    {
      labelAs: 'none',
      props: {
        label: 'Menu',
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
          { value: 'ship', label: 'Ship', icon: '📦' },
        ],
        children: 'Page content',
      },
    },
  ],
  [
    slideshowContract,
    Slideshow,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'one', title: 'Observe', description: 'Look a little slower.' },
          { value: 'two', title: 'Organise', description: 'Everything finds its place.' },
          { value: 'three', title: 'Review', description: 'One last look.' },
        ],
      },
    },
  ],
  [
    splitRevealContract,
    SplitReveal,
    { labelAs: 'none', props: { children: 'The new collection' } },
  ],
  [pixelRevealContract, PixelReveal, { labelAs: 'none', props: { children: 'Pixel by pixel' } }],
  [
    radialGalleryContract,
    RadialGallery,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
          { value: 'ship', label: 'Ship', icon: '📦' },
        ],
      },
    },
  ],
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
