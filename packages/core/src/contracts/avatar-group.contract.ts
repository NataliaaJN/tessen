import { defineContract, type ContractCase } from './contract.ts';
import { defineVariants } from '../variants.ts';

export const avatarGroupVariants = defineVariants({
  base: 't-avatar-group',
  variants: { size: ['md', 'xs', 'sm', 'lg', 'xl'] },
  defaults: { size: 'md' },
});

export type AvatarGroupVariantProps = NonNullable<Parameters<typeof avatarGroupVariants>[0]>;

export interface AvatarGroupItem {
  name: string;
  src?: string;
}

/** How many avatars are shown and how many are summed up in "+n". */
export function avatarOverflow(total: number, max?: number): { shown: number; hidden: number } {
  const shown = max !== undefined && max > 0 && total > max ? max : total;
  return { shown, hidden: total - shown };
}

/** Fixture: Ada Lovelace, Alan Turing, Grace Hopper and Katherine Johnson. */
const named = { 'aria-label': 'Team' };
const cases: ContractCase[] = [
  {
    id: 'defaults',
    describe: 'is a named group with every avatar',
    props: { attrs: named },
    expect: {
      role: 'group',
      name: 'Team',
      classes: ['t-avatar-group'],
      attrs: { 'data-size': 'md' },
      parts: { '.t-avatar-group__more': false },
      queries: [{ role: 'img', name: 'Ada Lovelace' }],
    },
  },
  {
    id: 'max',
    describe: 'max sums up the rest and says how many there are',
    props: { attrs: named, extra: { max: 2 } },
    expect: {
      within: { '.t-avatar-group__more': { text: '+2', role: 'img' } },
      queries: [{ role: 'img', name: '2 more' }],
    },
  },
  {
    id: 'size',
    describe: 'size reaches every avatar',
    props: { attrs: named, extra: { size: 'lg' } },
    expect: { within: { '.t-avatar': { attrs: { 'data-size': 'lg' } } } },
  },
  {
    id: 'passthrough-class',
    describe: 'a consumer class is added to the component class',
    props: { attrs: named, class: 'custom' },
    expect: { classes: ['t-avatar-group', 'custom'] },
  },
];

export const avatarGroupContract = defineContract({
  name: 'AvatarGroup',
  names: { vue: 'TAvatarGroup', react: 'AvatarGroup' },
  category: 'data-display',
  tier: 'T2',
  engine: 'native',
  apgPattern: 'https://www.w3.org/TR/wai-aria-1.2/#group',
  anatomy: ['root', 'avatar', 'more'],
  props: [
    { name: 'items', type: 'string', required: true },
    { name: 'max', type: 'string' },
    { name: 'size', type: 'enum', values: avatarGroupVariants.config.variants.size, default: 'md' },
    { name: 'moreLabel', type: 'string', default: '{count} more' },
  ],
  cases,
});
