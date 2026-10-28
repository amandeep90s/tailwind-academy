import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * Moves focus to the main region after client-side navigation so keyboard and
 * screen reader users start at the new page content (WCAG 2.4.3).
 */
export function RouteFocus({ targetId = 'main-content' }: { targetId?: string }) {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const target = document.getElementById(targetId);
    target?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [pathname, targetId]);

  return null;
}
