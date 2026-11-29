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
import type { Component } from 'vue';
import { describe, it } from 'vitest';
import { vueAdapter, type VueAdapterOptions } from '../../test/adapter.ts';
import {
  TTextRepel,
  TWeightWave,
  TRollText,
  TPointerTrail,
  TLogoCarousel,
  TPreloader,
  TFlipGrid,
  TCardDeck,
  TBeamLink,
  TSplitFlap,
  TAccordionGallery,
  TExpandingCards,
  TStackingCards,
  TSwapGrid,
  TFloatingMenu,
  TUnderlayNav,
  TSlideshow,
  TSplitReveal,
  TPixelReveal,
  TRadialGallery,
} from '../index.ts';

const cases: [Parameters<typeof runContract>[0], Component, VueAdapterOptions][] = [
  [textRepelContract, TTextRepel, { labelAs: 'none', props: { text: 'Keep your distance' } }],
  [weightWaveContract, TWeightWave, { labelAs: 'none', props: { text: 'Feel the weight' } }],
  [rollTextContract, TRollText, { labelAs: 'none', props: { text: 'Explore' } }],
  [
    pointerTrailContract,
    TPointerTrail,
    {
      props: {
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
          { value: 'ship', label: 'Ship', icon: '📦' },
        ],
      },
      labelAs: 'none',
      slots: { default: 'Move across this area' },
    },
  ],
  [
    logoCarouselContract,
    TLogoCarousel,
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
    TPreloader,
    {
      props: { progress: 40, label: 'Loading' },
      labelAs: 'none',
      slots: { default: 'Your workspace is ready' },
    },
  ],
  [
    cardDeckContract,
    TCardDeck,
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
    TSwapGrid,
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
    TStackingCards,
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
    TExpandingCards,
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
    TAccordionGallery,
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
  [splitFlapContract, TSplitFlap, { labelAs: 'none', props: { text: 'Gate 12' } }],
  [
    beamLinkContract,
    TBeamLink,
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
    TFlipGrid,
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
    TFloatingMenu,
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
    TUnderlayNav,
    {
      props: {
        label: 'Menu',
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
          { value: 'ship', label: 'Ship', icon: '📦' },
        ],
      },
      labelAs: 'none',
      slots: { default: 'Page content' },
    },
  ],
  [
    slideshowContract,
    TSlideshow,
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
    TSplitReveal,
    { labelAs: 'none', slots: { default: 'The new collection' } },
  ],
  [pixelRevealContract, TPixelReveal, { labelAs: 'none', slots: { default: 'Pixel by pixel' } }],
  [
    radialGalleryContract,
    TRadialGallery,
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
  runContract(contract, vueAdapter('Vue (VTU)', component, options));

  describe(`${contract.name} · axe`, () => {
    it('has no violations', async () => {
      const mounted = vueAdapter('axe', component, options).mount(contract.cases[0]?.props ?? {});
      await expectNoA11yViolations(mounted.root);
      mounted.unmount();
    });
  });
}
