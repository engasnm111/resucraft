import { jsPDF } from 'jspdf';
import { domToCanvas, domToPng } from 'modern-screenshot';
import { A4_HEIGHT_PX, A4_WIDTH_PX } from '../hooks/useA4AutoFit';
import { sanitizeFilename } from './filename';

const EXPORT_SCALE = 3;

async function waitForAssets(element: HTMLElement): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font API errors in restricted environments
    }
  }

  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode failures for broken images
        }
      }
    }),
  );

  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function triggerDataUrlDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export async function exportResumeToPng(a4Element: HTMLElement, title: string): Promise<void> {
  await waitForAssets(a4Element);

  const dataUrl = await domToPng(a4Element, {
    width: A4_WIDTH_PX,
    height: A4_HEIGHT_PX,
    scale: EXPORT_SCALE,
    backgroundColor: '#ffffff',
    style: {
      boxShadow: 'none',
      margin: '0',
      transform: 'none',
    },
    font: {
      preferredFormat: 'woff2',
    },
  });

  triggerDataUrlDownload(dataUrl, `${sanitizeFilename(title)}.png`);
}

export async function exportResumeToPdf(a4Element: HTMLElement, title: string): Promise<void> {
  await waitForAssets(a4Element);

  const canvas = await domToCanvas(a4Element, {
    width: A4_WIDTH_PX,
    height: A4_HEIGHT_PX,
    scale: EXPORT_SCALE,
    backgroundColor: '#ffffff',
    style: {
      boxShadow: 'none',
      margin: '0',
      transform: 'none',
    },
    font: {
      preferredFormat: 'woff2',
    },
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.96);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
  const blob = pdf.output('blob');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${sanitizeFilename(title)}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function triggerVectorPrint(): void {
  window.print();
}
