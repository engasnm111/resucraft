import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('print layout DOM contract', () => {
  it('renders print isolation hooks even when mobileView defaults to editor', () => {
    const { container } = render(<App />);

    const studioShell = container.querySelector('.studio-shell');
    const previewSlot = container.querySelector('.print-preview-slot');
    const zoomFrame = container.querySelector('.print-zoom-frame');
    const scaleWrapper = container.querySelector('#scale-wrapper');
    const printArea = container.querySelector('#resume-print-area');
    const editorPanel = container.querySelector('section[aria-label="Resume editor"]');

    expect(studioShell).toBeInTheDocument();
    expect(previewSlot).toBeInTheDocument();
    expect(zoomFrame).toBeInTheDocument();
    expect(scaleWrapper).toBeInTheDocument();
    expect(printArea).toBeInTheDocument();
    expect(editorPanel?.parentElement).toHaveClass('no-print');
  });
});
