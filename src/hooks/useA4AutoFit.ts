import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

export const A4_WIDTH_PX = 794;
export const A4_HEIGHT_PX = 1123;
export const MIN_FIT_SCALE = 0.4;

export function solveFitScale(
  measureHeight: (scale: number) => number,
  targetHeight = A4_HEIGHT_PX,
): number {
  if (measureHeight(1) <= targetHeight) {
    return 1;
  }

  // Reserve 1px for subpixel rounding when scaling down so bottom edges never clip.
  const safeTarget = targetHeight - 1;
  if (measureHeight(MIN_FIT_SCALE) * MIN_FIT_SCALE > safeTarget) {
    return MIN_FIT_SCALE;
  }

  let low = MIN_FIT_SCALE;
  let high = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (low + high) / 2;
    if (measureHeight(mid) * mid <= safeTarget) {
      low = mid;
    } else {
      high = mid;
    }
  }

  let best = Math.max(MIN_FIT_SCALE, Math.min(1, Math.floor(low * 10000) / 10000));

  for (let attempt = 0; attempt < 3; attempt++) {
    const measured = measureHeight(best);
    if (measured * best <= targetHeight) {
      break;
    }
    const next = Math.max(MIN_FIT_SCALE, Math.floor((safeTarget / measured) * 10000) / 10000);
    if (next >= best) {
      best = Math.max(MIN_FIT_SCALE, Math.floor((best - 0.001) * 10000) / 10000);
    } else {
      best = next;
    }
  }

  return best;
}

export function computeAndApplyFit(pageEl: HTMLElement, innerEl: HTMLElement): number {
  innerEl.style.transform = 'none';
  innerEl.style.transformOrigin = 'top left';
  innerEl.style.height = 'auto';
  innerEl.style.minHeight = '0';

  const measureHeight = (candidateScale: number): number => {
    innerEl.style.width = `${A4_WIDTH_PX / candidateScale}px`;
    const firstChild = innerEl.firstElementChild;
    const childHeight = firstChild instanceof HTMLElement ? firstChild.scrollHeight : 0;
    return Math.max(innerEl.scrollHeight, innerEl.offsetHeight, childHeight);
  };

  const clampedScale = solveFitScale(measureHeight, A4_HEIGHT_PX);
  innerEl.dataset.fitScale = String(clampedScale);
  pageEl.style.setProperty('--a4-fit-scale', String(clampedScale));

  if (clampedScale < 1) {
    innerEl.style.transform = `scale(${clampedScale})`;
    innerEl.style.width = `${A4_WIDTH_PX / clampedScale}px`;
    innerEl.style.height = 'auto';
    innerEl.style.minHeight = `${Math.ceil(A4_HEIGHT_PX / clampedScale)}px`;
  } else {
    innerEl.style.transform = 'none';
    innerEl.style.width = `${A4_WIDTH_PX}px`;
    innerEl.style.height = `${A4_HEIGHT_PX}px`;
    innerEl.style.minHeight = `${A4_HEIGHT_PX}px`;
  }

  return clampedScale;
}

export function useA4AutoFit(
  pageRef: RefObject<HTMLDivElement | null>,
  innerRef: RefObject<HTMLDivElement | null>,
  dependencyKey: string,
): number {
  const [fitScale, setFitScale] = useState(1);
  const currentScaleRef = useRef(1);
  const isMeasuringRef = useRef(false);

  useLayoutEffect(() => {
    const pageEl = pageRef.current;
    const innerEl = innerRef.current;
    if (!pageEl || !innerEl) return;

    isMeasuringRef.current = true;
    try {
      const nextScale = computeAndApplyFit(pageEl, innerEl);
      currentScaleRef.current = nextScale;
      setFitScale(nextScale);
    } finally {
      isMeasuringRef.current = false;
    }
  }, [pageRef, innerRef, dependencyKey]);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let observerRefits = 0;
    const maxObserverRefits = 3;

    const runMeasure = () => {
      if (cancelled || !pageRef.current || !innerRef.current) return;
      isMeasuringRef.current = true;
      try {
        const nextScale = computeAndApplyFit(pageRef.current, innerRef.current);
        currentScaleRef.current = nextScale;
        setFitScale(nextScale);
      } finally {
        isMeasuringRef.current = false;
      }
    };

    const scheduleFit = () => {
      if (cancelled) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        runMeasure();
      });
    };

    const runAfterFonts = async () => {
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed even if font readiness promise fails in test environments
        }
      }
      if (!cancelled) {
        scheduleFit();
      }
    };

    void runAfterFonts();

    const fonts = document.fonts;
    const handleFontsLoaded = () => {
      scheduleFit();
    };
    if (fonts && 'addEventListener' in fonts) {
      fonts.addEventListener('loadingdone', handleFontsLoaded);
    }

    const innerEl = innerRef.current;
    let resizeObserver: ResizeObserver | null = null;
    if (innerEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (cancelled || isMeasuringRef.current || observerRefits >= maxObserverRefits) return;
        const currentEl = innerRef.current;
        if (!currentEl) return;
        if (currentEl.scrollHeight * currentScaleRef.current > A4_HEIGHT_PX + 1) {
          observerRefits += 1;
          scheduleFit();
        }
      });
      resizeObserver.observe(innerEl);
    }

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (fonts && 'removeEventListener' in fonts) {
        fonts.removeEventListener('loadingdone', handleFontsLoaded);
      }
      resizeObserver?.disconnect();
    };
  }, [pageRef, innerRef, dependencyKey]);

  return fitScale;
}
