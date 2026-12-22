import { ArrowDown, ArrowUp, Plus, Trash2, X } from 'lucide-react';
import type { UiDictionary } from '../../i18n/translations';
import type { ResumeDocument } from '../../schemas/resumeSchema';
import { useResumeStore } from '../../store/useResumeStore';
import { FieldVisibilityButton } from './FieldVisibilityButton';

interface ExperienceTabProps {
  resume: ResumeDocument;
  t: UiDictionary;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors';

export function ExperienceTab({ resume, t }: ExperienceTabProps) {
  const addExperience = useResumeStore((s) => s.addExperience);
  const updateExperience = useResumeStore((s) => s.updateExperience);
  const removeExperience = useResumeStore((s) => s.removeExperience);
  const moveExperience = useResumeStore((s) => s.moveExperience);
  const addExperienceBullet = useResumeStore((s) => s.addExperienceBullet);
  const updateExperienceBullet = useResumeStore((s) => s.updateExperienceBullet);
  const removeExperienceBullet = useResumeStore((s) => s.removeExperienceBullet);
  const toggleVisibility = useResumeStore((s) => s.toggleVisibility);

  const visible = resume.visibility.experience;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.experience.heading}</h3>
        <div className="flex items-center gap-2">
          <FieldVisibilityButton
            visible={visible}
            onToggle={() => toggleVisibility('experience')}
            showLabel={t.visibility.showSection}
            hideLabel={t.visibility.hideSection}
          />
          <button
            type="button"
            onClick={addExperience}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-text)] hover:opacity-90 transition-opacity"
          >
            <Plus size={14} aria-hidden="true" />
            <span>{t.common.addItem}</span>
          </button>
        </div>
      </div>

      {resume.experience.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-inset)] p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">{t.experience.emptyTitle}</p>
          <p className="text-xs text-[var(--text-secondary)]">{t.experience.emptyDesc}</p>
          <button
            type="button"
            onClick={addExperience}
            className="mt-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <Plus size={14} aria-hidden="true" />
            <span>{t.common.addItem}</span>
          </button>
        </div>
      ) : (
        <div className={`space-y-4 ${visible ? '' : 'opacity-50'}`}>
          {resume.experience.map((exp, idx) => (
            <div
              key={exp.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.experience.itemLabel} {idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveExperience(exp.id, -1)}
                    aria-label={t.common.moveUp}
                    className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ArrowUp size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === resume.experience.length - 1}
                    onClick={() => moveExperience(exp.id, 1)}
                    aria-label={t.common.moveDown}
                    className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ArrowDown size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeExperience(exp.id)}
                    aria-label={t.common.remove}
                    className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                  >
                    <Trash2 size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`exp-title-${exp.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.experience.jobTitleLabel}
                  </label>
                  <input
                    id={`exp-title-${exp.id}`}
                    type="text"
                    value={exp.jobTitle}
                    onChange={(e) => updateExperience(exp.id, { jobTitle: e.target.value })}
                    placeholder={t.experience.jobTitlePlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`exp-company-${exp.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.experience.companyLabel}
                  </label>
                  <input
                    id={`exp-company-${exp.id}`}
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                    placeholder={t.experience.companyPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor={`exp-period-${exp.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.experience.periodLabel}
                  </label>
                  <input
                    id={`exp-period-${exp.id}`}
                    type="text"
                    value={exp.period}
                    onChange={(e) => updateExperience(exp.id, { period: e.target.value })}
                    placeholder={t.experience.periodPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                    {t.experience.detailsLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => addExperienceBullet(exp.id)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    <Plus size={12} aria-hidden="true" />
                    <span>{t.common.addBullet}</span>
                  </button>
                </div>
                <div className="space-y-1.5">
                  {exp.details.map((detail, bIdx) => (
                    <div key={`${exp.id}-b-${bIdx}`} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        aria-label={`${t.experience.detailsLabel} ${bIdx + 1}`}
                        value={detail}
                        onChange={(e) => updateExperienceBullet(exp.id, bIdx, e.target.value)}
                        placeholder={t.experience.detailPlaceholder}
                        className={INPUT_CLASS}
                      />
                      <button
                        type="button"
                        onClick={() => removeExperienceBullet(exp.id, bIdx)}
                        aria-label={t.common.remove}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[var(--text-muted)] hover:bg-[var(--danger-soft)] hover:text-[var(--danger)]"
                      >
                        <X size={14} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
