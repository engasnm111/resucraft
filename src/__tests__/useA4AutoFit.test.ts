import { describe, expect, it } from 'vitest';
import {
  A4_HEIGHT_PX,
  A4_WIDTH_PX,
  MIN_FIT_SCALE,
  computeAndApplyFit,
  solveFitScale,
} from '../hooks/useA4AutoFit';

function defineHeightProperty(el: HTMLElement, getter: () => number): void {
  Object.defineProperty(el, 'scrollHeight', {
    configurable: true,
    get: getter,
  });
  Object.defineProperty(el, 'offsetHeight', {
    configurable: true,
    get: getter,
  });
}

describe('solveFitScale', () => {
  it('returns 1 when content already fits within A4 height', () => {
    expect(solveFitScale(() => A4_HEIGHT_PX)).toBe(1);
    expect(solveFitScale(() => 920)).toBe(1);
  });

  it('converges without overflowing on discontinuous line-wrap height jumps', () => {
    const heightAtScale = (scale: number): number => {
      const width = A4_WIDTH_PX / scale;
      return width < 940 ? 1420 : 1290;
    };

    const solved = solveFitScale(heightAtScale, A4_HEIGHT_PX);

    expect(heightAtScale(solved) * solved).toBeLessThanOrEqual(A4_HEIGHT_PX);
    expect(solved).toBeGreaterThanOrEqual(0.78);
    expect(solved).toBeLessThan(1);
  });

  it('does not reset back to 1 when a wider trial width drops below A4 height', () => {
    const heightAtScale = (scale: number): number => {
      const width = A4_WIDTH_PX / scale;
      return width <= A4_WIDTH_PX + 1 ? 1320 : 1080;
    };

    const solved = solveFitScale(heightAtScale, A4_HEIGHT_PX);

    expect(solved).toBeLessThan(1);
    expect(solved).toBeGreaterThanOrEqual(MIN_FIT_SCALE);
    expect(heightAtScale(solved) * solved).toBeLessThanOrEqual(A4_HEIGHT_PX);
  });

  it('clamps extreme content heights to MIN_FIT_SCALE', () => {
    const solved = solveFitScale(() => 4000, A4_HEIGHT_PX);
    expect(solved).toBe(MIN_FIT_SCALE);
  });
});

describe('computeAndApplyFit', () => {
  it('applies scaled transform, expanded width, and full-page minHeight when overflowing', () => {
    const pageEl = document.createElement('div');
    const innerEl = document.createElement('div');
    const childEl = document.createElement('div');
    innerEl.appendChild(childEl);

    defineHeightProperty(innerEl, () => 1400);
    defineHeightProperty(childEl, () => 1400);

    const scale = computeAndApplyFit(pageEl, innerEl);

    expect(scale).toBeLessThan(1);
    expect(scale * 1400).toBeLessThanOrEqual(A4_HEIGHT_PX);
    expect(innerEl.style.transform).toBe(`scale(${scale})`);
    expect(innerEl.style.width).toBe(`${A4_WIDTH_PX / scale}px`);
    expect(innerEl.style.height).toBe('auto');
    expect(innerEl.style.minHeight).toBe(`${Math.ceil(A4_HEIGHT_PX / scale)}px`);
    expect(innerEl.dataset.fitScale).toBe(String(scale));
    expect(pageEl.style.getPropertyValue('--a4-fit-scale')).toBe(String(scale));
  });

  it('resets transform and keeps exact A4 dimensions when content fits', () => {
    const pageEl = document.createElement('div');
    const innerEl = document.createElement('div');
    const childEl = document.createElement('div');
    innerEl.appendChild(childEl);

    defineHeightProperty(innerEl, () => 980);
    defineHeightProperty(childEl, () => 980);

    const scale = computeAndApplyFit(pageEl, innerEl);

    expect(scale).toBe(1);
    expect(innerEl.style.transform).toBe('none');
    expect(innerEl.style.width).toBe(`${A4_WIDTH_PX}px`);
    expect(innerEl.style.height).toBe(`${A4_HEIGHT_PX}px`);
    expect(innerEl.style.minHeight).toBe(`${A4_HEIGHT_PX}px`);
    expect(innerEl.dataset.fitScale).toBe('1');
    expect(pageEl.style.getPropertyValue('--a4-fit-scale')).toBe('1');
  });
});
