import {
  layerRevealContract,
  prismViewsContract,
  tideMenuContract,
  approvalStampContract,
  depthTrailContract,
  transferBridgeContract,
  processRingContract,
  magnifierContract,
  gatherSelectContract,
  stageDetailContract,
  bookingFlowContract,
  crossingListContract,
  quantityStackContract,
  carouselContract,
  coverflowContract,
  progressCarouselContract,
  thumbnailCarouselContract,
} from '@tessen-ui/core';
import { expectNoA11yViolations, runContract } from '@tessen-ui/contract-runner';
import type { ComponentType } from 'react';
import { describe, it } from 'vitest';
import { reactAdapter, type ReactAdapterOptions } from '../../test/adapter.tsx';
import {
  LayerReveal,
  PrismViews,
  TideMenu,
  ApprovalStamp,
  DepthTrail,
  TransferBridge,
  ProcessRing,
  Magnifier,
  GatherSelect,
  StageDetail,
  BookingFlow,
  CrossingList,
  QuantityStack,
  Carousel,
  Coverflow,
  ProgressCarousel,
  ThumbnailCarousel,
} from '../index.ts';

const cases: [Parameters<typeof runContract>[0], unknown, ReactAdapterOptions][] = [
  [
    layerRevealContract,
    LayerReveal,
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
    prismViewsContract,
    PrismViews,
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
    tideMenuContract,
    TideMenu,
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
  [approvalStampContract, ApprovalStamp, { labelAs: 'none', props: { title: 'Draft' } }],
  [
    depthTrailContract,
    DepthTrail,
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
    transferBridgeContract,
    TransferBridge,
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
    processRingContract,
    ProcessRing,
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
  [magnifierContract, Magnifier, { labelAs: 'none', props: {} }],
  [
    gatherSelectContract,
    GatherSelect,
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
    stageDetailContract,
    StageDetail,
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
    bookingFlowContract,
    BookingFlow,
    {
      labelAs: 'none',
      props: {
        days: [
          { value: 'mon', weekday: 'Mon', label: '16', times: ['09:00', '11:30', '16:00'] },
          { value: 'tue', weekday: 'Tue', label: '17', times: ['10:00', '12:30'] },
        ],
      },
    },
  ],
  [
    crossingListContract,
    CrossingList,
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
    quantityStackContract,
    QuantityStack,
    { labelAs: 'none', props: { label: 'Notebook', price: 12 } },
  ],
  [
    carouselContract,
    Carousel,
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
    coverflowContract,
    Coverflow,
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
    progressCarouselContract,
    ProgressCarousel,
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
    thumbnailCarouselContract,
    ThumbnailCarousel,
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
