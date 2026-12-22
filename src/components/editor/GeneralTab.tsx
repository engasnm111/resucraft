import { useRef, type ChangeEvent } from 'react';
import { Minus, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import type { UiDictionary } from '../../i18n/translations';
import type { ResumeDocument } from '../../schemas/resumeSchema';
import { useResumeStore } from '../../store/useResumeStore';
import { resolvePhotoSize } from '../../templates/defaults';
import { getInitials } from '../../templates/helpers';
import { processProfileImage } from '../../utils/imageProcessor';
import { useToast } from '../ui/ToastProvider';
import { FieldVisibilityButton } from './FieldVisibilityButton';

interface GeneralTabProps {
  resume: ResumeDocument;
  t: UiDictionary;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors';

export function GeneralTab({ resume, t }: GeneralTabProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const updatePersonalField = useResumeStore((s) => s.updatePersonalField);
  const updateProfileImage = useResumeStore((s) => s.updateProfileImage);
  const setProfileImageSize = useResumeStore((s) => s.setProfileImageSize);
  const toggleVisibility = useResumeStore((s) => s.toggleVisibility);
  const { pushToast } = useToast();

  const photoSize = resolvePhotoSize(resume.styling);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await processProfileImage(file);
      updateProfileImage(dataUrl);
      pushToast('success', t.toasts.photoUpdated);
    } catch {
      pushToast('error', t.general.photoProcessingError);
    }
  };

  return (
    <div className="space-y-5">
      <div className="border-b border-[var(--border-subtle)] pb-2.5">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.general.heading}</h3>
      </div>

      {/* Photo card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
        <div
          className={`h-20 w-20 shrink-0 rounded-full overflow-hidden border-2 border-[var(--border-strong)] flex items-center justify-center text-lg font-bold bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-opacity ${
            resume.visibility.profileImage ? '' : 'opacity-40'
          }`}
        >
          {resume.personal.profileImage ? (
            <img
              src={resume.personal.profileImage}
              alt={resume.personal.name || t.general.photoTitle}
              width={80}
              height={80}
              className="h-full w-full object-cover"
            />
          ) : (
            <span>{getInitials(resume.personal.name)}</span>
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-2.5 w-full">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {t.general.photoTitle}
            </span>
            <FieldVisibilityButton
              visible={resume.visibility.profileImage}
              onToggle={() => toggleVisibility('profileImage')}
              showLabel={t.visibility.show}
              hideLabel={t.visibility.hide}
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {t.general.photoHint}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              id="profile-photo-upload"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="sr-only"
              onChange={(e) => {
                void handleFileChange(e);
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
            >
              <Upload size={13} aria-hidden="true" />
              <span>{t.general.uploadPhoto}</span>
            </button>
            {resume.personal.profileImage && (
              <button
                type="button"
                onClick={() => updateProfileImage(null)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--danger)] hover:bg-[var(--danger-soft)] transition-colors"
              >
                <Trash2 size={13} aria-hidden="true" />
                <span>{t.general.removePhoto}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
            <span className="text-xs text-[var(--text-secondary)]">{t.general.photoSize}</span>
            <div className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5">
              <button
                type="button"
                onClick={() => setProfileImageSize(photoSize - 8)}
                aria-label={`${t.general.photoSize} -8px`}
                className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              >
                <Minus size={13} aria-hidden="true" />
              </button>
              <span className="w-12 text-center text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                {photoSize}px
              </span>
              <button
                type="button"
                onClick={() => setProfileImageSize(photoSize + 8)}
                aria-label={`${t.general.photoSize} +8px`}
                className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              >
                <Plus size={13} aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setProfileImageSize(undefined)}
              className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline-offset-2 hover:underline"
            >
              <RotateCcw size={11} aria-hidden="true" />
              <span>{t.common.reset}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Name & Target role */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="field-full-name"
            className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
          >
            {t.general.nameLabel}
          </label>
          <input
            id="field-full-name"
            type="text"
            value={resume.personal.name}
            onChange={(e) => updatePersonalField('name', e.target.value)}
            placeholder={t.general.namePlaceholder}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="field-job-title"
              className="text-xs font-semibold text-[var(--text-secondary)]"
            >
              {t.general.jobTitleLabel}
            </label>
            <FieldVisibilityButton
              visible={resume.visibility.jobTitle}
              onToggle={() => toggleVisibility('jobTitle')}
              showLabel={t.visibility.show}
              hideLabel={t.visibility.hide}
            />
          </div>
          <input
            id="field-job-title"
            type="text"
            value={resume.personal.jobTitle}
            onChange={(e) => updatePersonalField('jobTitle', e.target.value)}
            placeholder={t.general.jobTitlePlaceholder}
            className={`${INPUT_CLASS} ${resume.visibility.jobTitle ? '' : 'opacity-50'}`}
          />
        </div>
      </div>

      {/* Summary */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="field-summary"
            className="text-xs font-semibold text-[var(--text-secondary)]"
          >
            {t.general.summaryLabel}
          </label>
          <FieldVisibilityButton
            visible={resume.visibility.summary}
            onToggle={() => toggleVisibility('summary')}
            showLabel={t.visibility.show}
            hideLabel={t.visibility.hide}
          />
        </div>
        <textarea
          id="field-summary"
          rows={5}
          value={resume.personal.summary}
          onChange={(e) => updatePersonalField('summary', e.target.value)}
          placeholder={t.general.summaryPlaceholder}
          className={`${INPUT_CLASS} leading-relaxed resize-y ${resume.visibility.summary ? '' : 'opacity-50'}`}
        />
      </div>
    </div>
  );
}
