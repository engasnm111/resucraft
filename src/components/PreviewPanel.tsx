import { useEffect, useRef, useState } from 'react';
import {
  FileDown,
  ImageDown,
  Loader2,
  Printer,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { A4_HEIGHT_PX, A4_WIDTH_PX } from '../hooks/useA4AutoFit';
import type { UiDictionary } from '../i18n/translations';
import type { ResumeDocument } from '../schemas/resumeSchema';
import { ResumeCanvas } from '../templates/ResumeCanvas';
import {
  exportResumeToPdf,
  exportResumeToPng,
  triggerVectorPrint,
} from '../utils/exportResume';
import { useToast } from './ui/ToastProvider';

interface PreviewPanelProps {
  resume: ResumeDocument;
  t: UiDictionary;
}

export function PreviewPanel({ resume, t }: PreviewPanelProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);

  const [zoom, setZoom] = useState(0.75);
  const [autoZoom, setAutoZoom] = useState(true);
  const [a4FitScale, setA4FitScale] = useState(1);
  const [exporting, setExporting] = useState<'png' | 'pdf' | null>(null);

  const { pushToast } = useToast();

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !autoZoom) return;

    const recalc = (width: number, height: number) => {
      if (width <= 0) return;
      const availableW = Math.max(240, width - 36);
      const scaleByWidth = availableW / A4_WIDTH_PX;
      const scaleByHeight = height > 300 ? (height - 40) / A4_HEIGHT_PX : 1;
      const fitted = Math.min(scaleByWidth, Math.max(scaleByHeight, scaleByWidth * 0.85), 1.0);
      setZoom(Math.max(0.32, Math.min(1.0, Number(fitted.toFixed(3)))));
    };

    const rect = viewport.getBoundingClientRect();
    recalc(rect.width, rect.height);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        recalc(entry.contentRect.width, entry.contentRect.height);
      }
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [autoZoom]);

  const handleZoomStep = (delta: number) => {
    setAutoZoom(false);
    setZoom((prev) => Math.max(0.3, Math.min(1.5, Number((prev + delta).toFixed(2)))));
  };

  const handleExportPng = async () => {
    if (!pageRef.current || exporting) return;
    setExporting('png');
    try {
      await exportResumeToPng(pageRef.current, resume.title);
      pushToast('success', t.toasts.exportedPng);
    } catch {
      pushToast('error', t.toasts.exportFailed);
    } finally {
      setExporting(null);
    }
  };

  const handleExportPdf = async () => {
    if (!pageRef.current || exporting) return;
    setExporting('pdf');
    try {
      await exportResumeToPdf(pageRef.current, resume.title);
      pushToast('success', t.toasts.exportedPdf);
    } catch {
      pushToast('error', t.toasts.exportFailed);
    } finally {
      setExporting(null);
    }
  };

  return (
    <section
      aria-label={t.preview.label}
      className="preview-panel flex flex-col h-full min-h-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] overflow-hidden"
    >
      {/* Preview Toolbar */}
      <div className="no-print shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 sm:px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[var(--text-secondary)] hidden sm:inline">
            {t.preview.label}
          </span>
          <div className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-0.5">
            <button
              type="button"
              onClick={() => handleZoomStep(-0.1)}
              aria-label={t.preview.zoomOut}
              className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            >
              <ZoomOut size={13} aria-hidden="true" />
            </button>
            <span className="w-11 text-center text-[11px] font-semibold text-[var(--text-primary)] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => handleZoomStep(0.1)}
              aria-label={t.preview.zoomIn}
              className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            >
              <ZoomIn size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setAutoZoom(true)}
              className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                autoZoom
                  ? 'text-[var(--accent-text)] bg-[var(--accent-soft)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.preview.fitButton}
            </button>
          </div>
          {a4FitScale < 0.995 && (
            <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-text)] tabular-nums">
              {t.preview.autoFitBadge} {Math.round(a4FitScale * 100)}%
            </span>
          )}
        </div>

        {/* Export actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={exporting !== null}
            onClick={() => {
              void handleExportPng();
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 sm:px-3 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-60 transition-colors whitespace-nowrap"
          >
            {exporting === 'png' ? (
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
            ) : (
              <ImageDown size={14} className="text-[var(--accent-text)]" aria-hidden="true" />
            )}
            <span>{exporting === 'png' ? t.preview.exportingPng : t.preview.exportPng}</span>
          </button>

          <button
            type="button"
            disabled={exporting !== null}
            onClick={() => {
              void handleExportPdf();
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 sm:px-3.5 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors whitespace-nowrap"
          >
            {exporting === 'pdf' ? (
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
            ) : (
              <FileDown size={14} aria-hidden="true" />
            )}
            <span>{exporting === 'pdf' ? t.preview.exportingPdf : t.preview.exportPdf}</span>
          </button>

          <button
            type="button"
            onClick={triggerVectorPrint}
            aria-label={t.preview.printVectorPdf}
            title={t.preview.printVectorPdf}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap"
          >
            <Printer size={14} aria-hidden="true" />
            <span className="hidden xl:inline">{t.preview.printVectorPdf}</span>
          </button>
        </div>
      </div>

      {/* Scrollable Paper Desk */}
      <div
        id="preview-viewport"
        ref={viewportRef}
        className="flex-1 min-h-0 overflow-auto p-4 sm:p-6 flex justify-center items-start"
      >
        <div
          className="print-zoom-frame"
          style={{
            width: `${Math.round(A4_WIDTH_PX * zoom)}px`,
            height: `${Math.round(A4_HEIGHT_PX * zoom)}px`,
            flexShrink: 0,
            position: 'relative',
          }}
        >
          <div
            id="scale-wrapper"
            style={{
              width: `${A4_WIDTH_PX}px`,
              height: `${A4_HEIGHT_PX}px`,
              transform: `scale(${zoom})`,
              transformOrigin: 'top left',
            }}
          >
            <ResumeCanvas
              resume={resume}
              pageRef={pageRef}
              onFitScaleChange={setA4FitScale}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
