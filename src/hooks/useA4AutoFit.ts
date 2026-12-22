import { useEffect, useState, type RefObject } from 'react';

export const A4_WIDTH_PX = 794;
export const A4_HEIGHT_PX = 1123;

function computeAndApplyFit(pageEl: HTMLElement, innerEl: HTMLElement): number {
  innerEl.style.transform = 'none';
  innerEl.style.transformOrigin = 'top left';
  innerEl.style.height = 'auto';
  innerEl.style.minHeight = '0';

  let scale = 1;
  for (let i = 0; i < 8; i++) {
    innerEl.style.width = `${A4_WIDTH_PX / scale}px`;
    const naturalHeight = innerEl.scrollHeight;
    if (naturalHeight <= A4_HEIGHT_PX) {
      scale = 1;
      break;
    }
    const nextScale = A4_HEIGHT_PX / naturalHeight;
    if (Math.abs(nextScale - scale) < 0.0005) {
      scale = nextScale;
      break;
    }
    scale = nextScale;
  }

  const clampedScale = Math.max(0.4, Math.min(1, scale));
  innerEl.dataset.fitScale = String(clampedScale);
  pageEl.style.setProperty('--a4-fit-scale', String(clampedScale));

  if (clampedScale < 1) {
    innerEl.style.transform = `scale(${clampedScale})`;
    innerEl.style.width = `${A4_WIDTH_PX / clampedScale}px`;
    innerEl.style.height = 'auto';
    innerEl.style.minHeight = '0';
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

  useEffect(() => {
    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;

    const runFit = async () => {
      const pageEl = pageRef.current;
      const innerEl = innerRef.current;
      if (!pageEl || !innerEl) return;

      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed even if font readiness promise fails in test environments
        }
      }

      if (cancelled) return;

      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (cancelled || !pageRef.current || !innerRef.current) return;
          const nextScale = computeAndApplyFit(pageRef.current, innerRef.current);
          setFitScale(nextScale);
        });
      });
    };

    void runFit();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [pageRef, innerRef, dependencyKey]);

  return fitScale;
}
