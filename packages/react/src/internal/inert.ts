import { version, type HTMLAttributes } from 'react';

// React 19 treats `inert` as a boolean (an empty string means false); React 18 only knows it as
// an unknown attribute, where the empty string is the way to set it.
const VALUE = Number.parseInt(version, 10) >= 19 ? true : '';

/** Props that take a subtree out of focus, pointer and assistive technology while `on`. */
export const inertWhen = (on: boolean): HTMLAttributes<HTMLElement> =>
  (on ? { inert: VALUE } : {}) as unknown as HTMLAttributes<HTMLElement>;
