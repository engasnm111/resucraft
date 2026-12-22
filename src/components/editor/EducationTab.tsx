import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { UiDictionary } from '../../i18n/translations';
import type { ResumeDocument } from '../../schemas/resumeSchema';
import { useResumeStore } from '../../store/useResumeStore';
import { FieldVisibilityButton } from './FieldVisibilityButton';

interface EducationTabProps {
  resume: ResumeDocument;
  t: UiDictionary;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors';

export function EducationTab({ resume, t }: EducationTabProps) {
  const addEducation = useResumeStore((s) => s.addEducation);
  const updateEducation = useResumeStore((s) => s.updateEducation);
  const removeEducation = useResumeStore((s) => s.removeEducation);
  const moveEducation = useResumeStore((s) => s.moveEducation);
  const toggleVisibility = useResumeStore((s) => s.toggleVisibility);

  const visible = resume.visibility.education;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.education.heading}</h3>
        <div className="flex items-center gap-2">
          <FieldVisibilityButton
            visible={visible}
            onToggle={() => toggleVisibility('education')}
            showLabel={t.visibility.showSection}
            hideLabel={t.visibility.hideSection}
          />
          <button
            type="button"
            onClick={addEducation}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-text)] hover:opacity-90 transition-opacity"
          >
            <Plus size={14} aria-hidden="true" />
            <span>{t.common.addItem}</span>
          </button>
        </div>
      </div>

      {resume.education.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-inset)] p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">{t.education.emptyTitle}</p>
          <p className="text-xs text-[var(--text-secondary)]">{t.education.emptyDesc}</p>
          <button
            type="button"
            onClick={addEducation}
            className="mt-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <Plus size={14} aria-hidden="true" />
            <span>{t.common.addItem}</span>
          </button>
        </div>
      ) : (
        <div className={`space-y-4 ${visible ? '' : 'opacity-50'}`}>
          {resume.education.map((edu, idx) => (
            <div
              key={edu.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.education.itemLabel} {idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveEducation(edu.id, -1)}
                    aria-label={t.common.moveUp}
                    className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ArrowUp size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === resume.education.length - 1}
                    onClick={() => moveEducation(edu.id, 1)}
                    aria-label={t.common.moveDown}
                    className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ArrowDown size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeEducation(edu.id)}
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
                    htmlFor={`edu-degree-${edu.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.education.degreeLabel}
                  </label>
                  <input
                    id={`edu-degree-${edu.id}`}
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                    placeholder={t.education.degreePlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`edu-inst-${edu.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.education.institutionLabel}
                  </label>
                  <input
                    id={`edu-inst-${edu.id}`}
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                    placeholder={t.education.institutionPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`edu-period-${edu.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.education.periodLabel}
                  </label>
                  <input
                    id={`edu-period-${edu.id}`}
                    type="text"
                    value={edu.period}
                    onChange={(e) => updateEducation(edu.id, { period: e.target.value })}
                    placeholder={t.education.periodPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`edu-gpax-${edu.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.education.gpaxLabel}
                  </label>
                  <input
                    id={`edu-gpax-${edu.id}`}
                    type="text"
                    value={edu.gpax}
                    onChange={(e) => updateEducation(edu.id, { gpax: e.target.value })}
                    placeholder={t.education.gpaxPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
