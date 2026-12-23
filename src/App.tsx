import { useEffect, useState, type DragEvent } from 'react';
import { AlertTriangle, FileUp, X } from 'lucide-react';
import { EditorPanel } from './components/EditorPanel';
import { Navbar } from './components/Navbar';
import { PreviewPanel } from './components/PreviewPanel';
import { ToastProvider, useToast } from './components/ui/ToastProvider';
import { UI_TEXT } from './i18n/translations';
import { useResumeStore } from './store/useResumeStore';
import { parseResumeJson } from './utils/importExport';

function StudioWorkspace() {
  const resumes = useResumeStore((s) => s.resumes);
  const activeResumeId = useResumeStore((s) => s.activeResumeId);
  const uiLang = useResumeStore((s) => s.uiLang);
  const theme = useResumeStore((s) => s.theme);
  const storageError = useResumeStore((s) => s.storageError);
  const clearStorageError = useResumeStore((s) => s.clearStorageError);
  const importResume = useResumeStore((s) => s.importResume);

  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [draggingFile, setDraggingFile] = useState(false);
  const { pushToast } = useToast();

  const activeResume =
    resumes.find((item) => item.id === activeResumeId) ?? resumes[0];
  const t = UI_TEXT[uiLang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', uiLang);
  }, [theme, uiLang]);

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (event.dataTransfer.types.includes('Files')) {
      event.preventDefault();
      if (!draggingFile) setDraggingFile(true);
    }
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (event.currentTarget === event.target) {
      setDraggingFile(false);
    }
  };

  const handleDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDraggingFile(false);
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') {
      pushToast('error', t.toasts.importFailedJson);
      return;
    }
    const text = await file.text();
    const result = parseResumeJson(text);
    if (result.ok) {
      importResume(result.resume);
      pushToast('success', result.migratedFromV1 ? t.toasts.importedLegacy : t.toasts.importedJson);
    } else {
      pushToast(
        'error',
        result.code === 'INVALID_JSON' ? t.toasts.importFailedJson : t.toasts.importFailedSchema,
      );
    }
  };

  if (!activeResume) return null;

  return (
    <div
      className="studio-shell min-h-screen lg:h-screen flex flex-col bg-[var(--bg-desk)] text-[var(--text-primary)] overflow-x-hidden lg:overflow-hidden"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={(e) => {
        void handleDrop(e);
      }}
    >
      <Navbar activeResume={activeResume} t={t} uiLang={uiLang} theme={theme} />

      {storageError && (
        <div
          role="alert"
          className="no-print flex items-center justify-between gap-3 border-b border-[var(--danger-border)] bg-[var(--danger-soft)] px-4 py-2 text-xs text-[var(--danger)]"
        >
          <span className="flex items-center gap-2 font-medium">
            <AlertTriangle size={14} aria-hidden="true" />
            <span>
              {t.storageErrorPrefix} {storageError}
            </span>
          </span>
          <button
            type="button"
            onClick={clearStorageError}
            aria-label={t.common.close}
            className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-black/10"
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Mobile View Switcher (< lg) */}
      <div className="no-print lg:hidden shrink-0 px-3 pt-3">
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            aria-pressed={mobileView === 'editor'}
            onClick={() => setMobileView('editor')}
            className={`min-h-[44px] rounded-lg text-sm font-semibold ${
              mobileView === 'editor'
                ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.mobileEditor}
          </button>
          <button
            type="button"
            aria-pressed={mobileView === 'preview'}
            onClick={() => setMobileView('preview')}
            className={`min-h-[44px] rounded-lg text-sm font-semibold ${
              mobileView === 'preview'
                ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.mobilePreview}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <main className="studio-main flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 p-3 sm:p-4 lg:p-5 overflow-hidden">
        <div
          className={`no-print lg:col-span-5 h-[calc(100vh-148px)] lg:h-full min-h-0 ${
            mobileView === 'editor' ? 'block' : 'hidden lg:block'
          }`}
        >
          <EditorPanel resume={activeResume} t={t} uiLang={uiLang} />
        </div>
        <div
          className={`print-preview-slot lg:col-span-7 h-[calc(100vh-148px)] lg:h-full min-h-0 ${
            mobileView === 'preview' ? 'block' : 'hidden lg:block'
          }`}
        >
          <PreviewPanel resume={activeResume} t={t} />
        </div>
      </main>

      {/* Drag & Drop JSON Overlay */}
      {draggingFile && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-[2px] pointer-events-none"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-[var(--accent)] bg-[var(--bg-surface)] px-10 py-8 text-center">
            <FileUp size={36} className="text-[var(--accent-text)]" />
            <div className="text-lg font-bold text-[var(--text-primary)]">{t.dropOverlay.title}</div>
            <div className="text-sm text-[var(--text-secondary)]">{t.dropOverlay.subtitle}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <StudioWorkspace />
    </ToastProvider>
  );
}
