import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { UiDictionary } from '../../i18n/translations';
import type { ResumeDocument } from '../../schemas/resumeSchema';
import { useResumeStore } from '../../store/useResumeStore';
import { FieldVisibilityButton } from './FieldVisibilityButton';

interface SkillsTabProps {
  resume: ResumeDocument;
  t: UiDictionary;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors';

export function SkillsTab({ resume, t }: SkillsTabProps) {
  const addSkill = useResumeStore((s) => s.addSkill);
  const updateSkill = useResumeStore((s) => s.updateSkill);
  const removeSkill = useResumeStore((s) => s.removeSkill);
  const moveSkill = useResumeStore((s) => s.moveSkill);
  const toggleVisibility = useResumeStore((s) => s.toggleVisibility);

  const visible = resume.visibility.skills;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.skills.heading}</h3>
        <div className="flex items-center gap-2">
          <FieldVisibilityButton
            visible={visible}
            onToggle={() => toggleVisibility('skills')}
            showLabel={t.visibility.showSection}
            hideLabel={t.visibility.hideSection}
          />
          <button
            type="button"
            onClick={addSkill}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-text)] hover:opacity-90 transition-opacity"
          >
            <Plus size={14} aria-hidden="true" />
            <span>{t.common.addItem}</span>
          </button>
        </div>
      </div>

      {resume.skills.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-inset)] p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">{t.skills.emptyTitle}</p>
          <p className="text-xs text-[var(--text-secondary)]">{t.skills.emptyDesc}</p>
          <button
            type="button"
            onClick={addSkill}
            className="mt-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <Plus size={14} aria-hidden="true" />
            <span>{t.common.addItem}</span>
          </button>
        </div>
      ) : (
        <div className={`space-y-3 ${visible ? '' : 'opacity-50'}`}>
          {resume.skills.map((skill, idx) => (
            <div
              key={skill.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 space-y-3"
            >
              <div className="flex items-center justify-end gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSkill(skill.id, -1)}
                  aria-label={t.common.moveUp}
                  className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] disabled:opacity-35"
                >
                  <ArrowUp size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={idx === resume.skills.length - 1}
                  onClick={() => moveSkill(skill.id, 1)}
                  aria-label={t.common.moveDown}
                  className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] disabled:opacity-35"
                >
                  <ArrowDown size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => removeSkill(skill.id)}
                  aria-label={t.common.remove}
                  className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                >
                  <Trash2 size={13} aria-hidden="true" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor={`skill-cat-${skill.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.skills.categoryLabel}
                  </label>
                  <input
                    id={`skill-cat-${skill.id}`}
                    type="text"
                    value={skill.category}
                    onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                    placeholder={t.skills.categoryPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor={`skill-items-${skill.id}`}
                    className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t.skills.itemsLabel}
                  </label>
                  <input
                    id={`skill-items-${skill.id}`}
                    type="text"
                    value={skill.items}
                    onChange={(e) => updateSkill(skill.id, { items: e.target.value })}
                    placeholder={t.skills.itemsPlaceholder}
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
