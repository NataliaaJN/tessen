import { expectNoA11yViolations, runContract } from '@tessen-ui/contract-runner';
import {
  tactileButtonContract,
  odometerContract,
  wavyTextContract,
  loaderContract,
  borderBeamContract,
  foilContract,
  signatureContract,
  progressRingContract,
  burstContract,
  knobContract,
  cardFanContract,
  dropZoneContract,
  scrollFadeContract,
  receiptContract,
} from '@tessen-ui/core';
import type { Component } from 'vue';
import { describe, it } from 'vitest';
import { vueAdapter, type VueAdapterOptions } from '../../test/adapter.ts';
import {
  TTactileButton,
  TOdometer,
  TWavyText,
  TLoader,
  TBorderBeam,
  TFoil,
  TSignature,
  TProgressRing,
  TBurst,
  TKnob,
  TCardFan,
  TDropZone,
  TScrollFade,
  TReceipt,
} from '../index.ts';

const cases: [Parameters<typeof runContract>[0], Component, VueAdapterOptions][] = [
  [tactileButtonContract, TTactileButton, {}],
  [odometerContract, TOdometer, { labelAs: 'none', props: { value: 12480 } }],
  [wavyTextContract, TWavyText, { labelAs: 'none', props: { text: 'Loading ideas' } }],
  [loaderContract, TLoader, { labelAs: 'none', props: { label: 'Preparing' } }],
  [borderBeamContract, TBorderBeam, {}],
  [foilContract, TFoil, { labelAs: 'none', slots: { default: 'Collector edition' } }],
  [
    signatureContract,
    TSignature,
    {
      labelAs: 'none',
      props: {
        path: 'M8 40 C 30 5, 45 5, 40 35 S 60 55, 75 28 S 100 20, 105 38 S 135 45, 150 22 S 175 30, 192 18',
        label: 'Signature',
      },
    },
  ],
  [progressRingContract, TProgressRing, { labelAs: 'none', props: { value: 68, label: 'Upload' } }],
  [burstContract, TBurst, { labelAs: 'none', slots: { default: 'Celebrate' } }],
  [knobContract, TKnob, { labelAs: 'none', props: { label: 'Volume' } }],
  [
    cardFanContract,
    TCardFan,
    {
      labelAs: 'none',
      props: {
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
        ],
      },
    },
  ],
  [
    dropZoneContract,
    TDropZone,
    { labelAs: 'none', slots: { default: 'Drop a file or choose one' } },
  ],
  [
    scrollFadeContract,
    TScrollFade,
    { labelAs: 'none', slots: { default: 'A list long enough to scroll.' } },
  ],
  [
    receiptContract,
    TReceipt,
    {
      labelAs: 'none',
      props: {
        title: 'Receipt',
        items: [
          { value: 'plan', title: 'Pro plan', description: '192.00' },
          { value: 'total', title: 'Total paid', description: '230.40' },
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
