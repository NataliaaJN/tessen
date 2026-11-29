import { panelPosition } from '@tessen-ui/core/contracts/multi-select';

/**
 * Shows a panel in the top layer (native Popover API), so no scrolling or clipping parent cuts it,
 * and keeps it next to its anchor. Without that API the panel stays positioned by CSS.
 * Returns the function that stops following the anchor.
 */
export function floatPanel(
  anchor: HTMLElement,
  panel: HTMLElement,
  matchWidth = false,
): () => void {
  if (typeof panel.showPopover !== 'function') return () => {};
  panel.popover = 'manual';
  panel.showPopover();
  const place = () => {
    const box = anchor.getBoundingClientRect();
    if (matchWidth) panel.style.width = `${box.width}px`;
    const { top, left } = panelPosition(
      box,
      { width: panel.offsetWidth, height: panel.offsetHeight },
      { width: window.innerWidth, height: window.innerHeight },
      !!anchor.closest('[dir="rtl"]'),
    );
    panel.style.top = `${top}px`;
    panel.style.left = `${left}px`;
  };
  place();
  window.addEventListener('scroll', place, { capture: true, passive: true });
  window.addEventListener('resize', place);
  return () => {
    window.removeEventListener('scroll', place, { capture: true });
    window.removeEventListener('resize', place);
  };
}
