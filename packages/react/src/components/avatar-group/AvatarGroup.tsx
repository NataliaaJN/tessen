import {
  avatarGroupVariants,
  avatarOverflow,
  type AvatarGroupItem,
  type AvatarGroupVariantProps,
} from '@tessen-ui/core/contracts/avatar-group';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx.ts';
import { Avatar } from '../avatar/index.ts';

export interface AvatarGroupProps extends AvatarGroupVariantProps, HTMLAttributes<HTMLDivElement> {
  items: readonly AvatarGroupItem[];
  /** Avatars shown before the rest is summed up in "+n". */
  max?: number;
  /** Accessible name of "+n". `{count}` is replaced. */
  moreLabel?: string;
}

/** Several people or things as overlapping avatars. Give it an accessible name. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { items, max, moreLabel = '{count} more', size, className, ...rest },
  ref,
) {
  const resolved = avatarGroupVariants({ size });
  const { shown, hidden } = avatarOverflow(items.length, max);
  return (
    <div
      role="group"
      {...rest}
      {...resolved.attrs}
      ref={ref}
      className={cx(resolved.class, className)}
    >
      {items.slice(0, shown).map((item, index) => (
        <Avatar key={index} name={item.name} src={item.src} size={size} />
      ))}
      {hidden > 0 && (
        <span
          className="t-avatar-group__more"
          role="img"
          aria-label={moreLabel.replace('{count}', String(hidden))}
        >
          +{hidden}
        </span>
      )}
    </div>
  );
});
