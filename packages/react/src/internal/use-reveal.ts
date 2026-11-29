import { motionAllowed } from '@tessen-ui/core/motion';
import { useState, type RefObject } from 'react';
import { useIsoLayoutEffect } from './use-iso-layout-effect.ts';

/**
 * `undefined` until mounted (the server renders the content visible), then `hidden` and `shown`
 * as the element enters the viewport. Stays `undefined` without IntersectionObserver or motion.
 */
export function useReveal(element: RefObject<HTMLElement | null>, repeat: boolean) {
  const [state, setState] = useState<'hidden' | 'shown'>();
  useIsoLayoutEffect(() => {
    const el = element.current;
    if (!el || typeof IntersectionObserver !== 'function') return;
    if (el.closest('[data-tessen-motion="off"]')) return;
    setState('hidden');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState('shown');
          if (!repeat) observer.disconnect();
        } else if (repeat && motionAllowed(el)) setState('hidden');
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [element, repeat]);
  return state;
}
