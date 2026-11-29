import { inject, provide, type ComputedRef, type InjectionKey } from 'vue';

export interface SegmentedContext {
  name: ComputedRef<string>;
  value: ComputedRef<string | undefined>;
  disabled: ComputedRef<boolean>;
  select: (next: string) => void;
}

const key: InjectionKey<SegmentedContext> = Symbol('t-segmented');

export const provideSegmented = (context: SegmentedContext) => provide(key, context);

export function useSegmented(): SegmentedContext {
  const context = inject(key);
  if (!context) throw new Error('TSegmentedControlItem must be inside TSegmentedControl');
  return context;
}
