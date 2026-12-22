import { useState } from 'react';
import { ChevronDown, ChevronRight, Minus, Plus, RotateCcw } from 'lucide-react';
import type { UiDictionary } from '../../i18n/translations';
import type {
  AppLanguage,
  CustomGaps,
  CustomSizes,
  FontFamily,
  FontSizeTier,
  MarginTier,
  ResumeDocument,
  TemplateId,
} from '../../schemas/resumeSchema';
import { useResumeStore } from '../../store/useResumeStore';
import {
  ACCENT_SWATCHES,
  FONT_FAMILY_OPTIONS,
  TEMPLATE_LIST,
  resolveTemplateGaps,
  resolveTemplateSizes,
} from '../../templates/defaults';
import { useToast } from '../ui/ToastProvider';

interface DesignTabProps {
  resume: ResumeDocument;
  t: UiDictionary;
  uiLang: AppLanguage;
}

const SELECT_CLASS =
  'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none transition-colors';

function TemplateMiniPreview({ id, accent }: { id: TemplateId; accent: string }) {
  switch (id) {
    case 'modern-slate':
      return (
        <div className="h-14 w-10 rounded border border-slate-300 bg-white overflow-hidden flex shrink-0">
          <div className="w-[36%] bg-slate-900 p-1 flex flex-col gap-1">
            <div className="h-2.5 w-2.5 rounded-full mx-auto" style={{ backgroundColor: accent }} />
            <div className="h-0.5 bg-slate-500 rounded" />
            <div className="h-0.5 bg-slate-600 rounded" />
          </div>
          <div className="flex-1 p-1.5 flex flex-col gap-1">
            <div className="h-1.5 bg-slate-900 rounded w-4/5" />
            <div className="h-0.5 rounded w-3/5" style={{ backgroundColor: accent }} />
            <div className="h-0.5 bg-slate-300 rounded mt-1" />
            <div className="h-0.5 bg-slate-200 rounded w-4/5" />
          </div>
        </div>
      );
    case 'ivory-minimal':
      return (
        <div className="h-14 w-10 rounded border border-stone-300 bg-[#fafaf9] p-1.5 flex flex-col items-center gap-1 shrink-0">
          <div className="h-1.5 bg-slate-900 rounded w-4/5 mt-0.5" />
          <div className="h-0.5 rounded w-1/2" style={{ backgroundColor: accent }} />
          <div className="h-px bg-stone-300 w-full mt-1" />
          <div className="h-0.5 bg-stone-400 rounded w-full" />
          <div className="h-0.5 bg-stone-300 rounded w-5/6" />
          <div className="h-px bg-stone-300 w-full mt-1" />
          <div className="h-0.5 bg-stone-300 rounded w-full" />
        </div>
      );
    case 'tech-emerald':
      return (
        <div className="h-14 w-10 rounded border border-slate-300 bg-white overflow-hidden flex flex-col shrink-0">
          <div className="h-4 bg-slate-900 p-1 flex items-center justify-between">
            <div className="h-1 rounded w-3/5" style={{ backgroundColor: accent }} />
            <div className="h-2 w-2 rounded-full bg-slate-600" />
          </div>
          <div className="flex-1 flex gap-1 p-1">
            <div className="flex-1 flex flex-col gap-1">
              <div className="h-0.5 bg-slate-400 rounded" />
              <div className="h-0.5 bg-slate-300 rounded" />
            </div>
            <div className="w-[34%] border-l border-slate-200 pl-1 flex flex-col gap-1">
              <div className="h-1.5 bg-slate-200 rounded" />
              <div className="h-1.5 bg-slate-100 rounded" />
            </div>
          </div>
        </div>
      );
    case 'creative-lavender':
      return (
        <div className="h-14 w-10 rounded border border-slate-300 bg-white overflow-hidden flex flex-col shrink-0">
          <div
            className="h-1.5 w-full"
            style={{ backgroundImage: `linear-gradient(90deg, ${accent}, #8b5cf6)` }}
          />
          <div className="flex-1 flex gap-1 p-1">
            <div className="w-[35%] border-r border-slate-200 pr-1 flex flex-col items-center gap-1">
              <div className="h-3 w-3 rounded-full border" style={{ borderColor: accent }} />
              <div className="h-0.5 bg-slate-300 rounded w-full" />
            </div>
            <div className="flex-1 flex flex-col gap-1 pt-0.5">
              <div className="h-1 rounded w-3/4" style={{ backgroundColor: accent }} />
              <div className="h-0.5 bg-slate-300 rounded" />
              <div className="h-0.5 bg-slate-200 rounded w-4/5" />
            </div>
          </div>
        </div>
      );
    case 'ats-classic':
      return (
        <div className="h-14 w-10 rounded border border-slate-300 bg-white p-1.5 flex flex-col gap-1 shrink-0">
          <div className="h-1.5 bg-slate-950 rounded w-3/4" />
          <div className="h-0.5 w-full" style={{ backgroundColor: accent }} />
          <div className="h-0.5 bg-slate-400 rounded w-full mt-0.5" />
          <div className="h-0.5 bg-slate-300 rounded w-5/6" />
          <div className="h-px bg-slate-300 w-full mt-0.5" />
          <div className="h-0.5 bg-slate-400 rounded w-full" />
          <div className="h-0.5 bg-slate-300 rounded w-4/5" />
        </div>
      );
    case 'executive-grid':
      return (
        <div className="h-14 w-10 rounded border border-slate-300 bg-white overflow-hidden flex flex-col shrink-0">
          <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />
          <div className="h-3.5 bg-slate-100 border-b border-slate-200 p-1">
            <div className="h-1 bg-slate-900 rounded w-2/3" />
          </div>
          <div className="flex-1 flex gap-1 p-1">
            <div className="flex-1 flex flex-col gap-1">
              <div className="h-0.5 bg-slate-400 rounded" />
              <div className="h-0.5 bg-slate-300 rounded" />
            </div>
            <div className="w-[38%] bg-slate-100 rounded-sm border border-slate-200" />
          </div>
        </div>
      );
  }
}

export function DesignTab({ resume, t, uiLang }: DesignTabProps) {
  const [sizesOpen, setSizesOpen] = useState(false);
  const [gapsOpen, setGapsOpen] = useState(false);

  const setTemplate = useResumeStore((s) => s.setTemplate);
  const setPrimaryColor = useResumeStore((s) => s.setPrimaryColor);
  const setFontFamily = useResumeStore((s) => s.setFontFamily);
  const setFontSizeTier = useResumeStore((s) => s.setFontSizeTier);
  const setMarginTier = useResumeStore((s) => s.setMarginTier);
  const setSectionLanguage = useResumeStore((s) => s.setSectionLanguage);
  const setCustomSize = useResumeStore((s) => s.setCustomSize);
  const setCustomGap = useResumeStore((s) => s.setCustomGap);
  const resetCustomSizes = useResumeStore((s) => s.resetCustomSizes);
  const resetCustomGaps = useResumeStore((s) => s.resetCustomGaps);
  const { pushToast } = useToast();

  const resolvedSizes = resolveTemplateSizes(resume.styling);
  const resolvedGaps = resolveTemplateGaps(resume.styling);

  const sizeKeys = Object.keys(t.design.sizeLabels) as Array<keyof CustomSizes>;
  const gapKeys = Object.keys(t.design.gapLabels) as Array<keyof CustomGaps>;

  return (
    <div className="space-y-6">
      {/* Templates */}
      <section className="space-y-3">
        <div className="border-b border-[var(--border-subtle)] pb-2.5">
          <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.design.templatesHeading}</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TEMPLATE_LIST.map((tpl) => {
            const active = resume.styling.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTemplate(tpl.id)}
                className={`text-left flex items-start gap-3 rounded-xl border p-3 transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]'
                }`}
              >
                <TemplateMiniPreview id={tpl.id} accent={active ? resume.styling.primaryColor : tpl.defaultAccent} />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-bold text-[var(--text-primary)] truncate">{tpl.name}</span>
                  </div>
                  <span className="inline-block text-[10px] font-semibold text-[var(--accent-text)]">
                    {tpl.tag[uiLang]}
                  </span>
                  <p className="text-[11px] leading-snug text-[var(--text-secondary)]">
                    {tpl.description[uiLang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Typography & Colors */}
      <section className="space-y-4">
        <div className="border-b border-[var(--border-subtle)] pb-2.5">
          <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.design.styleHeading}</h3>
        </div>

        {/* Accent Color */}
        <div className="space-y-2">
          <label
            htmlFor="field-accent-color"
            className="block text-xs font-semibold text-[var(--text-secondary)]"
          >
            {t.design.accentColor}
          </label>
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              id="field-accent-color"
              type="color"
              value={resume.styling.primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="h-9 w-11 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-0.5"
            />
            <div className="flex flex-wrap items-center gap-1.5">
              {ACCENT_SWATCHES.map((swatch) => {
                const selected = resume.styling.primaryColor.toLowerCase() === swatch.hex.toLowerCase();
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    aria-label={swatch.name}
                    aria-pressed={selected}
                    onClick={() => setPrimaryColor(swatch.hex)}
                    className={`h-7 w-7 rounded-full border-2 transition-transform ${
                      selected
                        ? 'scale-110 border-[var(--text-primary)]'
                        : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Resume headings language */}
          <div>
            <span className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              {t.design.headingLanguage}
            </span>
            <div className="grid grid-cols-2 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1">
              {(['en', 'th'] as const).map((lang) => {
                const active = resume.styling.sectionLanguage === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSectionLanguage(lang)}
                    className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lang === 'en' ? 'English' : 'ภาษาไทย'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Family */}
          <div>
            <label
              htmlFor="field-font-family"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              {t.design.fontFamily}
            </label>
            <select
              id="field-font-family"
              value={resume.styling.fontFamily}
              onChange={(e) => setFontFamily(e.target.value as FontFamily)}
              className={SELECT_CLASS}
            >
              {FONT_FAMILY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label} ({opt.note[uiLang]})
                </option>
              ))}
            </select>
          </div>

          {/* Font size preset */}
          <div>
            <label
              htmlFor="field-font-size"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              {t.design.fontSize}
            </label>
            <select
              id="field-font-size"
              value={resume.styling.fontSize}
              onChange={(e) => setFontSizeTier(e.target.value as FontSizeTier)}
              className={SELECT_CLASS}
            >
              <option value="small">{t.design.sizeOptions.small}</option>
              <option value="medium">{t.design.sizeOptions.medium}</option>
              <option value="large">{t.design.sizeOptions.large}</option>
            </select>
          </div>

          {/* Margins preset */}
          <div>
            <label
              htmlFor="field-margins"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              {t.design.margins}
            </label>
            <select
              id="field-margins"
              value={resume.styling.margins}
              onChange={(e) => setMarginTier(e.target.value as MarginTier)}
              className={SELECT_CLASS}
            >
              <option value="compact">{t.design.marginOptions.compact}</option>
              <option value="normal">{t.design.marginOptions.normal}</option>
              <option value="spacious">{t.design.marginOptions.spacious}</option>
            </select>
          </div>
        </div>
      </section>

      {/* Collapsible Custom Font Sizes */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            aria-expanded={sizesOpen}
            onClick={() => setSizesOpen((v) => !v)}
            className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)] flex-1 text-left"
          >
            {sizesOpen ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
            <span>{t.design.customSizesHeading}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetCustomSizes();
              pushToast('info', t.toasts.resetDone);
            }}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw size={11} aria-hidden="true" />
            <span>{t.common.resetDefaults}</span>
          </button>
        </div>
        {sizesOpen && (
          <div className="px-4 pb-4 space-y-3 border-t border-[var(--border-subtle)] pt-3">
            <p className="text-[11px] text-[var(--text-secondary)]">{t.design.customSizesHint}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {sizeKeys.map((key) => {
                const isLineHeight = key === 'expLineHeight';
                const step = isLineHeight ? 0.1 : 0.5;
                const val = resolvedSizes[key];
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5"
                  >
                    <span className="text-[11px] font-medium text-[var(--text-secondary)] truncate">
                      {t.design.sizeLabels[key]}
                    </span>
                    <div className="inline-flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setCustomSize(key, val - step)}
                        aria-label={`Decrease ${t.design.sizeLabels[key]}`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Minus size={11} aria-hidden="true" />
                      </button>
                      <span className="w-10 text-center text-[11px] font-semibold tabular-nums text-[var(--text-primary)]">
                        {isLineHeight ? val.toFixed(1) : `${val}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCustomSize(key, val + step)}
                        aria-label={`Increase ${t.design.sizeLabels[key]}`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Plus size={11} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Collapsible Custom Gaps */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            aria-expanded={gapsOpen}
            onClick={() => setGapsOpen((v) => !v)}
            className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)] flex-1 text-left"
          >
            {gapsOpen ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
            <span>{t.design.customGapsHeading}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetCustomGaps();
              pushToast('info', t.toasts.resetDone);
            }}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw size={11} aria-hidden="true" />
            <span>{t.common.resetDefaults}</span>
          </button>
        </div>
        {gapsOpen && (
          <div className="px-4 pb-4 space-y-3 border-t border-[var(--border-subtle)] pt-3">
            <p className="text-[11px] text-[var(--text-secondary)]">{t.design.customGapsHint}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {gapKeys.map((key) => {
                const val = resolvedGaps[key];
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5"
                  >
                    <span className="text-[11px] font-medium text-[var(--text-secondary)] truncate">
                      {t.design.gapLabels[key]}
                    </span>
                    <div className="inline-flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setCustomGap(key, val - 2)}
                        aria-label={`Decrease ${t.design.gapLabels[key]}`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Minus size={11} aria-hidden="true" />
                      </button>
                      <span className="w-10 text-center text-[11px] font-semibold tabular-nums text-[var(--text-primary)]">
                        {val}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCustomGap(key, val + 2)}
                        aria-label={`Increase ${t.design.gapLabels[key]}`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Plus size={11} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
