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
import type { ComponentType } from 'react';
import { describe, it } from 'vitest';
import { reactAdapter, type ReactAdapterOptions } from '../../test/adapter.tsx';
import {
  TactileButton,
  Odometer,
  WavyText,
  Loader,
  BorderBeam,
  Foil,
  Signature,
  ProgressRing,
  Burst,
  Knob,
  CardFan,
  DropZone,
  ScrollFade,
  Receipt,
} from '../index.ts';

const cases: [Parameters<typeof runContract>[0], unknown, ReactAdapterOptions][] = [
  [tactileButtonContract, TactileButton, {}],
  [odometerContract, Odometer, { labelAs: 'none', props: { value: 12480 } }],
  [wavyTextContract, WavyText, { labelAs: 'none', props: { text: 'Loading ideas' } }],
  [loaderContract, Loader, { labelAs: 'none', props: { label: 'Preparing' } }],
  [borderBeamContract, BorderBeam, {}],
  [foilContract, Foil, { labelAs: 'none', props: { children: 'Collector edition' } }],
  [
    signatureContract,
    Signature,
    {
      labelAs: 'none',
      props: {
        path: 'M8 40 C 30 5, 45 5, 40 35 S 60 55, 75 28 S 100 20, 105 38 S 135 45, 150 22 S 175 30, 192 18',
        label: 'Signature',
      },
    },
  ],
  [progressRingContract, ProgressRing, { labelAs: 'none', props: { value: 68, label: 'Upload' } }],
  [burstContract, Burst, { labelAs: 'none', props: { children: 'Celebrate' } }],
  [knobContract, Knob, { labelAs: 'none', props: { label: 'Volume' } }],
  [
    cardFanContract,
    CardFan,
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
    DropZone,
    { labelAs: 'none', props: { children: 'Drop a file or choose one' } },
  ],
  [
    scrollFadeContract,
    ScrollFade,
    { labelAs: 'none', props: { children: 'A list long enough to scroll.' } },
  ],
  [
    receiptContract,
    Receipt,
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
