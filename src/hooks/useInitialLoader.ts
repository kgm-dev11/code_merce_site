import { useEffect, useState } from 'react';

interface InitialLoaderState {
  isLoading: boolean;
}

/**
 * Intelligent initial loading manager:
 * - Waits for DOM load, web fonts (document.fonts.ready), and critical logo asset
 *   (handling failed image requests gracefully without blocking).
 * - Enforces a brief 550ms minimum window so the branded loader doesn't flash awkwardly,
 *   unless prefers-reduced-motion is enabled.
 * - Enforces a 2200ms hard ceiling so slow/offline networks never trap the user.
 */
export function useInitialLoader(criticalAssetUrls: string[]): InitialLoaderState {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const start = performance.now();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDuration = prefersReduced ? 0 : 600;
    const maxTimeout = 2200;

    const preloadImage = (url: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve(); // Graceful fallback on asset failure
        img.src = url;
        if (img.complete) resolve();
      });

    const waitForWindowLoad = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', () => resolve(), { once: true, passive: true });
      }
    });

    const waitForFonts =
      'fonts' in document && document.fonts?.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const finish = () => {
      if (cancelled) return;
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, minDuration - elapsed);
      window.setTimeout(() => {
        if (!cancelled) setIsLoading(false);
      }, remaining);
    };

    const hardFallbackTimer = window.setTimeout(() => {
      if (!cancelled) setIsLoading(false);
    }, maxTimeout);

    Promise.all([
      waitForWindowLoad,
      waitForFonts,
      ...criticalAssetUrls.map(preloadImage),
    ]).then(() => {
      window.clearTimeout(hardFallbackTimer);
      finish();
    });

    return () => {
      cancelled = true;
      window.clearTimeout(hardFallbackTimer);
    };
  }, [criticalAssetUrls]);

  // Prevent background scrolling while initial loader is visible
  useEffect(() => {
    if (isLoading) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
    return undefined;
  }, [isLoading]);

  return { isLoading };
}
