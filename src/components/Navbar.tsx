import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  ChevronDown,
  Copy,
  Download,
  Eraser,
  FolderOpen,
  Languages,
  Moon,
  Pencil,
  Plus,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import type { UiDictionary } from '../i18n/translations';
import type { AppLanguage, ResumeDocument, ThemeMode } from '../schemas/resumeSchema';
import { useResumeStore } from '../store/useResumeStore';
import { exportResumeFile, parseResumeJson } from '../utils/importExport';
import { BrandLogo } from './BrandLogo';
import { Modal } from './ui/Modal';
import { useToast } from './ui/ToastProvider';

interface NavbarProps {
  activeResume: ResumeDocument;
  t: UiDictionary;
  uiLang: AppLanguage;
  theme: ThemeMode;
}

export function Navbar({ activeResume, t, uiLang, theme }: NavbarProps) {
  const resumes = useResumeStore((s) => s.resumes);
  const selectResume = useResumeStore((s) => s.selectResume);
  const createResume = useResumeStore((s) => s.createResume);
  const importResume = useResumeStore((s) => s.importResume);
  const renameResume = useResumeStore((s) => s.renameResume);
  const duplicateResume = useResumeStore((s) => s.duplicateResume);
  const deleteResume = useResumeStore((s) => s.deleteResume);
  const clearAllData = useResumeStore((s) => s.clearAllData);
  const setUiLang = useResumeStore((s) => s.setUiLang);
  const toggleTheme = useResumeStore((s) => s.toggleTheme);

  const { pushToast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPreset, setNewPreset] = useState<'blank' | 'sample-en' | 'sample-th'>('blank');

  const [renameModalOpen, setRenameModalOpen] = useState(false);
  const [renameValue, setRenameValue] = useState('');

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [clearModalOpen, setClearModalOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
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

  const handleExportJson = () => {
    exportResumeFile(activeResume);
    pushToast('success', t.toasts.exportedJson);
  };

  const openCreateModal = () => {
    setNewTitle('');
    setNewPreset('blank');
    setMenuOpen(false);
    setCreateModalOpen(true);
  };

  const openRenameModal = () => {
    setRenameValue(activeResume.title);
    setMenuOpen(false);
    setRenameModalOpen(true);
  };

  const submitCreate = () => {
    createResume(newPreset, newTitle.trim() || undefined);
    setCreateModalOpen(false);
    pushToast('success', t.toasts.created);
  };

  const submitRename = () => {
    if (!renameValue.trim()) return;
    renameResume(activeResume.id, renameValue);
    setRenameModalOpen(false);
    pushToast('success', t.toasts.renamed);
  };

  const handleDuplicate = () => {
    duplicateResume(activeResume.id);
    setMenuOpen(false);
    pushToast('success', t.toasts.duplicated);
  };

  const confirmDelete = () => {
    deleteResume(activeResume.id);
    setDeleteModalOpen(false);
    pushToast('info', t.toasts.deleted);
  };

  const confirmClearAll = () => {
    clearAllData();
    setClearModalOpen(false);
    pushToast('info', t.toasts.cleared);
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 sm:px-5 h-16 flex items-center justify-between gap-2 sm:gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <BrandLogo subtitle={t.brandSubtitle} />
          <span className="hidden xl:inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] whitespace-nowrap">
            {t.localOnlyBadge}
          </span>
        </div>

        {/* Center/Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          {/* Multi-resume selector */}
          <div className="hidden md:flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 h-9 max-w-[230px]">
            <FolderOpen size={14} className="shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
            <label htmlFor="resume-switcher" className="sr-only">
              {t.resumeSelectorLabel}
            </label>
            <select
              id="resume-switcher"
              value={activeResume.id}
              onChange={(e) => selectResume(e.target.value)}
              className="bg-transparent text-xs font-semibold text-[var(--text-primary)] outline-none truncate w-full pr-1"
            >
              {resumes.map((r) => (
                <option key={r.id} value={r.id} className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                  {r.title}
                </option>
              ))}
            </select>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="sr-only"
            onChange={(e) => {
              void handleImportFile(e);
            }}
          />

          {/* Quick Import / Export buttons on lg+ */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="hidden lg:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap"
          >
            <Upload size={14} aria-hidden="true" />
            <span>{uiLang === 'th' ? 'นำเข้า' : 'Import'}</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="hidden lg:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap"
          >
            <Download size={14} aria-hidden="true" />
            <span>{uiLang === 'th' ? 'สำรองไฟล์' : 'Backup'}</span>
          </button>

          {/* Actions dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-9 min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 sm:px-3 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap"
            >
              <Plus size={14} className="text-[var(--accent-text)]" aria-hidden="true" />
              <span className="hidden sm:inline">{t.actionsMenu}</span>
              <ChevronDown size={13} aria-hidden="true" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 z-50"
                style={{ boxShadow: 'var(--shadow-popover)' }}
              >
                <div className="md:hidden px-2 py-1.5 border-b border-[var(--border-subtle)] mb-1">
                  <label htmlFor="mobile-resume-switcher" className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                    {t.resumeSelectorLabel}
                  </label>
                  <select
                    id="mobile-resume-switcher"
                    value={activeResume.id}
                    onChange={(e) => {
                      selectResume(e.target.value);
                      setMenuOpen(false);
                    }}
                    className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-1.5 text-xs text-[var(--text-primary)]"
                  >
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={openCreateModal}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <Plus size={14} className="text-[var(--accent-text)]" aria-hidden="true" />
                  <span>{t.newResume}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={openRenameModal}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <Pencil size={14} className="text-[var(--text-secondary)]" aria-hidden="true" />
                  <span>{t.rename}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleDuplicate}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <Copy size={14} className="text-[var(--text-secondary)]" aria-hidden="true" />
                  <span>{t.duplicate}</span>
                </button>

                <div className="my-1 border-t border-[var(--border-subtle)]" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    fileInputRef.current?.click();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <Upload size={14} className="text-[var(--text-secondary)]" aria-hidden="true" />
                  <span>{t.importJson}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    handleExportJson();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <Download size={14} className="text-[var(--text-secondary)]" aria-hidden="true" />
                  <span>{t.exportJson}</span>
                </button>

                <div className="my-1 border-t border-[var(--border-subtle)]" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setDeleteModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                >
                  <Trash2 size={14} aria-hidden="true" />
                  <span>{t.delete}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setClearModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                >
                  <Eraser size={14} aria-hidden="true" />
                  <span>{t.clearAllData}</span>
                </button>
              </div>
            )}
          </div>

          {/* Language toggle */}
          <button
            type="button"
            onClick={() => setUiLang(uiLang === 'en' ? 'th' : 'en')}
            aria-label={t.switchLangLabel}
            className="inline-flex h-9 min-w-[44px] items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <Languages size={14} className="text-[var(--text-secondary)]" aria-hidden="true" />
            <span>{uiLang === 'en' ? 'TH' : 'EN'}</span>
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
            className="inline-flex h-9 w-9 min-w-[36px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            {theme === 'dark' ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Create Resume Modal */}
      <Modal
        open={createModalOpen}
        title={t.modals.createTitle}
        onClose={() => setCreateModalOpen(false)}
        closeLabel={t.common.close}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitCreate();
          }}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="new-resume-title"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              {t.modals.createNameLabel}
            </label>
            <input
              id="new-resume-title"
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder={t.modals.createNamePlaceholder}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <span className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              {t.modals.createPresetLabel}
            </span>
            <div className="grid grid-cols-1 gap-2">
              {(
                [
                  { id: 'blank', label: t.newBlank },
                  { id: 'sample-en', label: t.newSampleEn },
                  { id: 'sample-th', label: t.newSampleTh },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={newPreset === preset.id}
                  onClick={() => setNewPreset(preset.id)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    newPreset === preset.id
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateModalOpen(false)}
              className="rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
            >
              {t.common.confirm}
            </button>
          </div>
        </form>
      </Modal>

      {/* Rename Modal */}
      <Modal
        open={renameModalOpen}
        title={t.modals.renameTitle}
        onClose={() => setRenameModalOpen(false)}
        closeLabel={t.common.close}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitRename();
          }}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="rename-resume-input"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              {t.modals.renameLabel}
            </label>
            <input
              id="rename-resume-input"
              type="text"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setRenameModalOpen(false)}
              className="rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
            >
              {t.common.save}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={deleteModalOpen}
        title={t.modals.deleteTitle}
        onClose={() => setDeleteModalOpen(false)}
        closeLabel={t.common.close}
      >
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t.modals.deleteDesc}
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDeleteModalOpen(false)}
              className="rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
            >
              {t.common.cancel}
            </button>
            <button
              type="button"
              onClick={confirmDelete}
              className="rounded-lg bg-[var(--danger)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
            >
              {t.delete}
            </button>
          </div>
        </div>
      </Modal>

      {/* Clear All Data Modal */}
      <Modal
        open={clearModalOpen}
        title={t.modals.clearAllTitle}
        onClose={() => setClearModalOpen(false)}
        closeLabel={t.common.close}
      >
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t.modals.clearAllDesc}
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setClearModalOpen(false)}
              className="rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
            >
              {t.common.cancel}
            </button>
            <button
              type="button"
              onClick={confirmClearAll}
              className="rounded-lg bg-[var(--danger)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
            >
              {t.common.confirm}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
