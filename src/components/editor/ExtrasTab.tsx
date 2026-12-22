import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { UiDictionary } from '../../i18n/translations';
import type { ResumeDocument } from '../../schemas/resumeSchema';
import { useResumeStore } from '../../store/useResumeStore';
import { FieldVisibilityButton } from './FieldVisibilityButton';

interface ExtrasTabProps {
  resume: ResumeDocument;
  t: UiDictionary;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors';

export function ExtrasTab({ resume, t }: ExtrasTabProps) {
  const toggleVisibility = useResumeStore((s) => s.toggleVisibility);
  const addProject = useResumeStore((s) => s.addProject);
  const updateProject = useResumeStore((s) => s.updateProject);
  const removeProject = useResumeStore((s) => s.removeProject);
  const moveProject = useResumeStore((s) => s.moveProject);

  const addCertification = useResumeStore((s) => s.addCertification);
  const updateCertification = useResumeStore((s) => s.updateCertification);
  const removeCertification = useResumeStore((s) => s.removeCertification);
  const moveCertification = useResumeStore((s) => s.moveCertification);

  const addLanguage = useResumeStore((s) => s.addLanguage);
  const updateLanguage = useResumeStore((s) => s.updateLanguage);
  const removeLanguage = useResumeStore((s) => s.removeLanguage);
  const moveLanguage = useResumeStore((s) => s.moveLanguage);

  return (
    <div className="space-y-7">
      <div className="border-b border-[var(--border-subtle)] pb-2.5">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.extras.heading}</h3>
      </div>

      {/* Projects */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            {t.extras.projectsTitle}
          </h4>
          <div className="flex items-center gap-2">
            <FieldVisibilityButton
              visible={resume.visibility.projects}
              onToggle={() => toggleVisibility('projects')}
              showLabel={t.visibility.show}
              hideLabel={t.visibility.hide}
            />
            <button
              type="button"
              onClick={addProject}
              className="inline-flex min-h-[30px] items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-text)]"
            >
              <Plus size={13} aria-hidden="true" />
              <span>{t.common.addItem}</span>
            </button>
          </div>
        </div>
        {resume.projects.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[var(--border-subtle)] p-4 text-xs text-[var(--text-secondary)]">
            {t.extras.projectsEmpty}
          </p>
        ) : (
          <div className={`space-y-3 ${resume.visibility.projects ? '' : 'opacity-50'}`}>
            {resume.projects.map((proj, idx) => (
              <div
                key={proj.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3.5 space-y-2.5"
              >
                <div className="flex justify-end gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveProject(proj.id, -1)}
                    aria-label={t.common.moveUp}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-35"
                  >
                    <ArrowUp size={12} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === resume.projects.length - 1}
                    onClick={() => moveProject(proj.id, 1)}
                    aria-label={t.common.moveDown}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-35"
                  >
                    <ArrowDown size={12} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProject(proj.id)}
                    aria-label={t.common.remove}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                  >
                    <Trash2 size={12} aria-hidden="true" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor={`proj-name-${proj.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                      {t.extras.projectName}
                    </label>
                    <input
                      id={`proj-name-${proj.id}`}
                      type="text"
                      value={proj.name}
                      onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                      placeholder={t.extras.projectNamePlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor={`proj-role-${proj.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                      {t.extras.projectRole}
                    </label>
                    <input
                      id={`proj-role-${proj.id}`}
                      type="text"
                      value={proj.role}
                      onChange={(e) => updateProject(proj.id, { role: e.target.value })}
                      placeholder={t.extras.projectRolePlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor={`proj-period-${proj.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                      {t.extras.projectPeriod}
                    </label>
                    <input
                      id={`proj-period-${proj.id}`}
                      type="text"
                      value={proj.period}
                      onChange={(e) => updateProject(proj.id, { period: e.target.value })}
                      placeholder={t.extras.projectPeriodPlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor={`proj-url-${proj.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                      {t.extras.projectUrl}
                    </label>
                    <input
                      id={`proj-url-${proj.id}`}
                      type="text"
                      value={proj.url}
                      onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                      placeholder={t.extras.projectUrlPlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor={`proj-desc-${proj.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                      {t.extras.projectDesc}
                    </label>
                    <textarea
                      id={`proj-desc-${proj.id}`}
                      rows={2}
                      value={proj.description}
                      onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                      placeholder={t.extras.projectDescPlaceholder}
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Certifications */}
      <section className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            {t.extras.certsTitle}
          </h4>
          <div className="flex items-center gap-2">
            <FieldVisibilityButton
              visible={resume.visibility.certifications}
              onToggle={() => toggleVisibility('certifications')}
              showLabel={t.visibility.show}
              hideLabel={t.visibility.hide}
            />
            <button
              type="button"
              onClick={addCertification}
              className="inline-flex min-h-[30px] items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-text)]"
            >
              <Plus size={13} aria-hidden="true" />
              <span>{t.common.addItem}</span>
            </button>
          </div>
        </div>
        {resume.certifications.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[var(--border-subtle)] p-4 text-xs text-[var(--text-secondary)]">
            {t.extras.certsEmpty}
          </p>
        ) : (
          <div className={`space-y-3 ${resume.visibility.certifications ? '' : 'opacity-50'}`}>
            {resume.certifications.map((cert, idx) => (
              <div
                key={cert.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3.5 space-y-2.5"
              >
                <div className="flex justify-end gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveCertification(cert.id, -1)}
                    aria-label={t.common.moveUp}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-35"
                  >
                    <ArrowUp size={12} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === resume.certifications.length - 1}
                    onClick={() => moveCertification(cert.id, 1)}
                    aria-label={t.common.moveDown}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-35"
                  >
                    <ArrowDown size={12} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeCertification(cert.id)}
                    aria-label={t.common.remove}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                  >
                    <Trash2 size={12} aria-hidden="true" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="sm:col-span-2">
                    <label htmlFor={`cert-name-${cert.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                      {t.extras.certName}
                    </label>
                    <input
                      id={`cert-name-${cert.id}`}
                      type="text"
                      value={cert.name}
                      onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                      placeholder={t.extras.certNamePlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor={`cert-year-${cert.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                      {t.extras.certYear}
                    </label>
                    <input
                      id={`cert-year-${cert.id}`}
                      type="text"
                      value={cert.year}
                      onChange={(e) => updateCertification(cert.id, { year: e.target.value })}
                      placeholder={t.extras.certYearPlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor={`cert-issuer-${cert.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                      {t.extras.certIssuer}
                    </label>
                    <input
                      id={`cert-issuer-${cert.id}`}
                      type="text"
                      value={cert.issuer}
                      onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                      placeholder={t.extras.certIssuerPlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Languages */}
      <section className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            {t.extras.langsTitle}
          </h4>
          <div className="flex items-center gap-2">
            <FieldVisibilityButton
              visible={resume.visibility.languages}
              onToggle={() => toggleVisibility('languages')}
              showLabel={t.visibility.show}
              hideLabel={t.visibility.hide}
            />
            <button
              type="button"
              onClick={addLanguage}
              className="inline-flex min-h-[30px] items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-text)]"
            >
              <Plus size={13} aria-hidden="true" />
              <span>{t.common.addItem}</span>
            </button>
          </div>
        </div>
        {resume.languages.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[var(--border-subtle)] p-4 text-xs text-[var(--text-secondary)]">
            {t.extras.langsEmpty}
          </p>
        ) : (
          <div className={`space-y-2.5 ${resume.visibility.languages ? '' : 'opacity-50'}`}>
            {resume.languages.map((lang, idx) => (
              <div
                key={lang.id}
                className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3"
              >
                <div className="flex-1">
                  <label htmlFor={`lang-name-${lang.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                    {t.extras.langName}
                  </label>
                  <input
                    id={`lang-name-${lang.id}`}
                    type="text"
                    value={lang.name}
                    onChange={(e) => updateLanguage(lang.id, { name: e.target.value })}
                    placeholder={t.extras.langNamePlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor={`lang-prof-${lang.id}`} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                    {t.extras.langProficiency}
                  </label>
                  <input
                    id={`lang-prof-${lang.id}`}
                    type="text"
                    value={lang.proficiency}
                    onChange={(e) => updateLanguage(lang.id, { proficiency: e.target.value })}
                    placeholder={t.extras.langProficiencyPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex items-center justify-end gap-1 pb-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveLanguage(lang.id, -1)}
                    aria-label={t.common.moveUp}
                    className="inline-flex h-8 w-8 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-35"
                  >
                    <ArrowUp size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === resume.languages.length - 1}
                    onClick={() => moveLanguage(lang.id, 1)}
                    aria-label={t.common.moveDown}
                    className="inline-flex h-8 w-8 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-35"
                  >
                    <ArrowDown size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeLanguage(lang.id)}
                    aria-label={t.common.remove}
                    className="inline-flex h-8 w-8 items-center justify-center rounded text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                  >
                    <Trash2 size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
