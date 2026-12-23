import { describe, expect, it } from 'vitest';
import { relaxFrozenFlowBox } from '../utils/exportResume';

function applyFrozenSize(el: HTMLElement, width = '320px', height = '18px'): void {
  el.style.setProperty('width', width);
  el.style.setProperty('inline-size', width);
  el.style.setProperty('height', height);
  el.style.setProperty('block-size', height);
}

describe('relaxFrozenFlowBox', () => {
  it('strips frozen height and block-size from flow containers while keeping width', () => {
    for (const tag of ['div', 'section', 'article', 'header', 'ul', 'li', 'p', 'h2']) {
      const el = document.createElement(tag);
      applyFrozenSize(el, '420px', '20px');

      relaxFrozenFlowBox(el);

      expect(el.style.getPropertyValue('height')).toBe('');
      expect(el.style.getPropertyValue('block-size')).toBe('');
      expect(el.style.getPropertyValue('width')).toBe('420px');
      expect(el.style.getPropertyValue('inline-size')).toBe('420px');
    }
  });

  it('strips height, block-size, width, and inline-size from inline or empty spans', () => {
    const inlineSpan = document.createElement('span');
    inlineSpan.style.display = 'inline';
    inlineSpan.textContent = 'Creator (TypeScript, Electron, MCP, SQLite)';
    applyFrozenSize(inlineSpan, '240px', '18px');

    relaxFrozenFlowBox(inlineSpan);

    expect(inlineSpan.style.getPropertyValue('height')).toBe('');
    expect(inlineSpan.style.getPropertyValue('block-size')).toBe('');
    expect(inlineSpan.style.getPropertyValue('width')).toBe('');
    expect(inlineSpan.style.getPropertyValue('inline-size')).toBe('');

    const defaultSpan = document.createElement('span');
    defaultSpan.textContent = 'Project title';
    applyFrozenSize(defaultSpan, '120px', '18px');

    relaxFrozenFlowBox(defaultSpan);

    expect(defaultSpan.style.getPropertyValue('height')).toBe('');
    expect(defaultSpan.style.getPropertyValue('block-size')).toBe('');
    expect(defaultSpan.style.getPropertyValue('width')).toBe('');
    expect(defaultSpan.style.getPropertyValue('inline-size')).toBe('');
  });

  it('strips frozen size properties from blockified flex-item spans', () => {
    const flexItemSpan = document.createElement('span');
    flexItemSpan.style.display = 'block';
    flexItemSpan.textContent = 'LINKEDIN';
    applyFrozenSize(flexItemSpan, '48px', '14px');

    relaxFrozenFlowBox(flexItemSpan);

    expect(flexItemSpan.style.getPropertyValue('height')).toBe('');
    expect(flexItemSpan.style.getPropertyValue('block-size')).toBe('');
    expect(flexItemSpan.style.getPropertyValue('width')).toBe('');
    expect(flexItemSpan.style.getPropertyValue('inline-size')).toBe('');
  });

  it('preserves explicit dimensions on fixed-geometry elements', () => {
    const cases: Array<() => HTMLElement> = [
      () => {
        const el = document.createElement('div');
        el.id = 'resume-print-area';
        return el;
      },
      () => {
        const el = document.createElement('div');
        el.className = 'a4-page';
        return el;
      },
      () => {
        const el = document.createElement('div');
        el.className = 'a4-inner';
        return el;
      },
      () => {
        const el = document.createElement('div');
        el.className = 'rounded-full overflow-hidden shrink-0';
        return el;
      },
      () => {
        const el = document.createElement('span');
        el.className = 'w-[3px] shrink-0 rounded-full mt-1';
        return el;
      },
      () => {
        const el = document.createElement('div');
        el.className = 'h-2.5 w-full shrink-0';
        return el;
      },
      () => {
        const el = document.createElement('span');
        el.className = 'w-5 h-[2px] shrink-0';
        return el;
      },
      () => {
        const el = document.createElement('div');
        el.className = 'flex w-full h-full min-h-[1123px] bg-white';
        return el;
      },
    ];

    for (const createEl of cases) {
      const el = createEl();
      applyFrozenSize(el, '794px', '1123px');

      relaxFrozenFlowBox(el);

      expect(el.style.getPropertyValue('width')).toBe('794px');
      expect(el.style.getPropertyValue('inline-size')).toBe('794px');
      expect(el.style.getPropertyValue('height')).toBe('1123px');
      expect(el.style.getPropertyValue('block-size')).toBe('1123px');
    }
  });

  it('ignores non-element nodes', () => {
    const textNode = document.createTextNode('hello');
    expect(() => relaxFrozenFlowBox(textNode)).not.toThrow();
  });
});
