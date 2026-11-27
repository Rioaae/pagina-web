import { useEffect, useState, type RefObject } from 'react';
import { clamp01 } from '../utils/scrollMath';

/**
 * Pure React 19 hook tracking user's prefers-reduced-motion setting.
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPrefersReduced(event.matches);
    setPrefersReduced(mediaQuery.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return prefersReduced;
}

export type ScrollRangeMode = 'sticky' | 'exit' | 'enter';

/**
 * High-performance scroll-scrubbing hook.
 * Computes normalized progress [0..1] inside requestAnimationFrame without forcing
 * React re-renders on every scroll tick: callers update DOM refs / CSS variables directly,
 * and only update React state when discrete chapter indices change.
 */
export function useScrollScrub(
  targetRef: RefObject<HTMLElement | null>,
  onUpdate: (progress: number) => void,
  mode: ScrollRangeMode = 'sticky',
  disabled = false,
): void {
  useEffect(() => {
    if (disabled || typeof window === 'undefined') return;

    let rafId = 0;
    let ticking = false;

    const compute = () => {
      ticking = false;
      const el = targetRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;

      let progress = 0;
      if (mode === 'enter') {
        // 0 when top enters bottom of viewport, 1 once top settles in upper quarter of viewport
        const travel = Math.max(1, viewportH * 0.78);
        progress = clamp01((viewportH - rect.top) / travel);
      } else if (mode === 'exit') {
        // 0 when top is at 0, 1 when bottom leaves top of viewport
        const total = Math.max(1, el.offsetHeight);
        progress = clamp01(-rect.top / total);
      } else {
        // Sticky storytelling range: 0 when top hits 0, 1 when bottom hits viewport bottom
        const scrollable = Math.max(1, el.offsetHeight - viewportH);
        progress = clamp01(-rect.top / scrollable);
      }

      onUpdate(progress);
    };

    const schedule = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('orientationchange', schedule, { passive: true });
    window.visualViewport?.addEventListener('resize', schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('orientationchange', schedule);
      window.visualViewport?.removeEventListener('resize', schedule);
    };
  }, [targetRef, onUpdate, mode, disabled]);
}
