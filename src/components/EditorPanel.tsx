import { useState } from 'react';
import {
  Briefcase,
  Contact,
  GraduationCap,
  Layers,
  Palette,
  User,
  Wrench,
} from 'lucide-react';
import type { UiDictionary } from '../i18n/translations';
import type { AppLanguage, ResumeDocument } from '../schemas/resumeSchema';
import { ContactTab } from './editor/ContactTab';
import { DesignTab } from './editor/DesignTab';
import { EducationTab } from './editor/EducationTab';
import { ExperienceTab } from './editor/ExperienceTab';
import { ExtrasTab } from './editor/ExtrasTab';
import { GeneralTab } from './editor/GeneralTab';
import { SkillsTab } from './editor/SkillsTab';

type EditorTabId =
  | 'general'
  | 'contact'
  | 'experience'
  | 'education'
  | 'skills'
  | 'extras'
  | 'design';

interface EditorPanelProps {
  resume: ResumeDocument;
  t: UiDictionary;
  uiLang: AppLanguage;
}

export function EditorPanel({ resume, t, uiLang }: EditorPanelProps) {
  const [activeTab, setActiveTab] = useState<EditorTabId>('general');

  const tabs: Array<{ id: EditorTabId; label: string; Icon: typeof User }> = [
    { id: 'general', label: t.tabs.general, Icon: User },
    { id: 'contact', label: t.tabs.contact, Icon: Contact },
    { id: 'experience', label: t.tabs.experience, Icon: Briefcase },
    { id: 'education', label: t.tabs.education, Icon: GraduationCap },
    { id: 'skills', label: t.tabs.skills, Icon: Wrench },
    { id: 'extras', label: t.tabs.extras, Icon: Layers },
    { id: 'design', label: t.tabs.design, Icon: Palette },
  ];

  return (
    <section
      aria-label="Resume editor"
      className="no-print flex flex-col h-full min-h-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
    >
      {/* Scrollable Tab Bar */}
      <div
        role="tablist"
        aria-label="Editor sections"
        className="flex shrink-0 overflow-x-auto border-b border-[var(--border-subtle)] bg-[var(--bg-inset)]"
      >
        {tabs.map(({ id, label, Icon }) => {
          const selected = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              id={`editor-tab-${id}`}
              aria-controls={`editor-panel-${id}`}
              onClick={() => setActiveTab(id)}
              className={`inline-flex shrink-0 items-center gap-1 px-2.5 py-2.5 text-[11px] xl:text-xs font-semibold border-b-2 transition-colors whitespace-nowrap min-h-[44px] ${
                selected
                  ? 'border-[var(--accent)] text-[var(--accent-text)] bg-[var(--bg-surface)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
              }`}
            >
              <Icon size={13} aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div
        role="tabpanel"
        id={`editor-panel-${activeTab}`}
        aria-labelledby={`editor-tab-${activeTab}`}
        className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5"
      >
        {activeTab === 'general' && <GeneralTab resume={resume} t={t} />}
        {activeTab === 'contact' && <ContactTab resume={resume} t={t} />}
        {activeTab === 'experience' && <ExperienceTab resume={resume} t={t} />}
        {activeTab === 'education' && <EducationTab resume={resume} t={t} />}
        {activeTab === 'skills' && <SkillsTab resume={resume} t={t} />}
        {activeTab === 'extras' && <ExtrasTab resume={resume} t={t} />}
        {activeTab === 'design' && <DesignTab resume={resume} t={t} uiLang={uiLang} />}
      </div>

      {/* Quiet local persistence status bar */}
      <div className="shrink-0 flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-2 text-[11px] text-[var(--text-secondary)]">
        <span className="truncate font-medium">{resume.title}</span>
        <span className="shrink-0 ml-3">{t.savedLocally}</span>
      </div>
    </section>
  );
}
