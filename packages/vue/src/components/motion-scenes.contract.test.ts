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
import type { Component } from 'vue';
import { describe, it } from 'vitest';
import { vueAdapter, type VueAdapterOptions } from '../../test/adapter.ts';
import {
  TLayerReveal,
  TPrismViews,
  TTideMenu,
  TApprovalStamp,
  TDepthTrail,
  TTransferBridge,
  TProcessRing,
  TMagnifier,
  TGatherSelect,
  TStageDetail,
  TBookingFlow,
  TCrossingList,
  TQuantityStack,
  TCarousel,
  TCoverflow,
  TProgressCarousel,
  TThumbnailCarousel,
} from '../index.ts';

const cases: [Parameters<typeof runContract>[0], Component, VueAdapterOptions][] = [
  [
    layerRevealContract,
    TLayerReveal,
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
    TPrismViews,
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
    TTideMenu,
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
  [approvalStampContract, TApprovalStamp, { labelAs: 'none', props: { title: 'Draft' } }],
  [
    depthTrailContract,
    TDepthTrail,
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
    TTransferBridge,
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
    TProcessRing,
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
  [magnifierContract, TMagnifier, { labelAs: 'none', props: {} }],
  [
    gatherSelectContract,
    TGatherSelect,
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
    TStageDetail,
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
    TBookingFlow,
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
    TCrossingList,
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
    TQuantityStack,
    { labelAs: 'none', props: { label: 'Notebook', price: 12 } },
  ],
  [
    carouselContract,
    TCarousel,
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
    TCoverflow,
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
    TProgressCarousel,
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
    TThumbnailCarousel,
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
  runContract(contract, vueAdapter('Vue (VTU)', component, options));

  describe(`${contract.name} · axe`, () => {
    it('has no violations', async () => {
      const mounted = vueAdapter('axe', component, options).mount(contract.cases[0]?.props ?? {});
      await expectNoA11yViolations(mounted.root);
      mounted.unmount();
    });
  });
}
