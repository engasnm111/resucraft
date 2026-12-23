import { create } from 'zustand';
import {
  createBlankResume,
  createId,
  createSampleEnglishResume,
  createSampleThaiResume,
} from '../data/presets';
import {
  workspaceStateSchema,
  type AppLanguage,
  type CertificationItem,
  type ContactInfo,
  type CustomGaps,
  type CustomSizes,
  type EducationItem,
  type ExperienceItem,
  type FontFamily,
  type FontSizeTier,
  type LanguageItem,
  type MarginTier,
  type ProjectItem,
  type ResumeDocument,
  type SkillItem,
  type TemplateId,
  type ThemeMode,
  type VisibilityKey,
} from '../schemas/resumeSchema';
import { TEMPLATE_METADATA, resolveTemplateGaps, resolveTemplateSizes } from '../templates/defaults';

const STORAGE_KEY = 'resucraft:workspace:v2';

type NewResumePreset = 'blank' | 'sample-en' | 'sample-th';

interface ResumeStoreState {
  resumes: ResumeDocument[];
  activeResumeId: string;
  uiLang: AppLanguage;
  theme: ThemeMode;
  storageError: string | null;

  setUiLang: (lang: AppLanguage) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  clearStorageError: () => void;

  selectResume: (id: string) => void;
  createResume: (preset: NewResumePreset, customTitle?: string) => string;
  importResume: (resume: ResumeDocument) => string;
  renameResume: (id: string, newTitle: string) => void;
  duplicateResume: (id: string) => string | null;
  deleteResume: (id: string) => void;
  clearAllData: () => void;

  updatePersonalField: (field: 'name' | 'jobTitle' | 'summary', value: string) => void;
  updateProfileImage: (dataUrl: string | null) => void;
  updateContactField: (field: keyof ContactInfo, value: string) => void;
  toggleVisibility: (key: VisibilityKey) => void;

  addExperience: () => void;
  updateExperience: (id: string, patch: Partial<Omit<ExperienceItem, 'id' | 'details'>>) => void;
  removeExperience: (id: string) => void;
  moveExperience: (id: string, direction: -1 | 1) => void;
  addExperienceBullet: (expId: string) => void;
  updateExperienceBullet: (expId: string, bulletIndex: number, value: string) => void;
  removeExperienceBullet: (expId: string, bulletIndex: number) => void;

  addEducation: () => void;
  updateEducation: (id: string, patch: Partial<Omit<EducationItem, 'id'>>) => void;
  removeEducation: (id: string) => void;
  moveEducation: (id: string, direction: -1 | 1) => void;

  addSkill: () => void;
  updateSkill: (id: string, patch: Partial<Omit<SkillItem, 'id'>>) => void;
  removeSkill: (id: string) => void;
  moveSkill: (id: string, direction: -1 | 1) => void;

  addProject: () => void;
  updateProject: (id: string, patch: Partial<Omit<ProjectItem, 'id'>>) => void;
  removeProject: (id: string) => void;
  moveProject: (id: string, direction: -1 | 1) => void;

  addCertification: () => void;
  updateCertification: (id: string, patch: Partial<Omit<CertificationItem, 'id'>>) => void;
  removeCertification: (id: string) => void;
  moveCertification: (id: string, direction: -1 | 1) => void;

  addLanguage: () => void;
  updateLanguage: (id: string, patch: Partial<Omit<LanguageItem, 'id'>>) => void;
  removeLanguage: (id: string) => void;
  moveLanguage: (id: string, direction: -1 | 1) => void;

  setTemplate: (template: TemplateId) => void;
  setPrimaryColor: (hex: string) => void;
  setFontFamily: (font: FontFamily) => void;
  setFontSizeTier: (tier: FontSizeTier) => void;
  setMarginTier: (tier: MarginTier) => void;
  setSectionLanguage: (lang: AppLanguage) => void;
  setProfileImageSize: (px: number | undefined) => void;
  setCustomSize: (key: keyof CustomSizes, value: number) => void;
  setCustomGap: (key: keyof CustomGaps, value: number) => void;
  resetCustomSizes: () => void;
  resetCustomGaps: () => void;
}

function createInitialSamples(): { resumes: ResumeDocument[]; activeResumeId: string } {
  const en = createSampleEnglishResume();
  const th = createSampleThaiResume();
  return { resumes: [en, th], activeResumeId: en.id };
}

function sanitizeLegacySampleRecord(doc: ResumeDocument): ResumeDocument {
  const { contact } = doc.personal;
  const isOldEnSample =
    contact.phone === '+1 (555) 014-8920' &&
    contact.email.endsWith('@example.com') &&
    contact.linkedin.endsWith('-example');
  const isOldThSample =
    contact.phone === '080-000-0192' &&
    contact.email.endsWith('@example.com') &&
    contact.linkedin.endsWith('-example');

  if (isOldEnSample) {
    return {
      ...doc,
      title: 'Sample Candidate — Product Engineer',
      personal: {
        ...doc.personal,
        name: 'Sample Candidate',
        contact: {
          ...contact,
          email: 'sample.candidate@example.com',
          linkedin: 'linkedin.com/in/sample-candidate-demo',
          website: 'sample-candidate.example.com',
        },
      },
    };
  }

  if (isOldThSample) {
    return {
      ...doc,
      title: 'ตัวอย่าง นามสมมติ — Full Stack Developer',
      personal: {
        ...doc.personal,
        name: 'ตัวอย่าง นามสมมติ',
        contact: {
          ...contact,
          email: 'sample.th@example.com',
          linkedin: 'linkedin.com/in/sample-th-demo',
          website: 'sample-th.example.com',
        },
      },
    };
  }

  return doc;
}

function readInitialWorkspace(): {
  resumes: ResumeDocument[];
  activeResumeId: string;
  uiLang: AppLanguage;
  theme: ThemeMode;
} {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = workspaceStateSchema.safeParse(JSON.parse(raw));
        if (parsed.success && parsed.data.resumes.length > 0) {
          const resumes = parsed.data.resumes.map(sanitizeLegacySampleRecord);
          const exists = resumes.some((r) => r.id === parsed.data.activeResumeId);
          return {
            resumes,
            activeResumeId: exists && parsed.data.activeResumeId
              ? parsed.data.activeResumeId
              : resumes[0]!.id,
            uiLang: parsed.data.uiLang,
            theme: parsed.data.theme,
          };
        }
      }
    } catch {
      // Fallback to clean sample workspace if storage is unreadable or corrupted
    }
  }
  const initial = createInitialSamples();
  return { ...initial, uiLang: 'en', theme: 'dark' };
}

function persistWorkspace(state: {
  resumes: ResumeDocument[];
  activeResumeId: string;
  uiLang: AppLanguage;
  theme: ThemeMode;
}): string | null {
  if (typeof window === 'undefined') return null;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        resumes: state.resumes,
        activeResumeId: state.activeResumeId,
        uiLang: state.uiLang,
        theme: state.theme,
      }),
    );
    return null;
  } catch (err) {
    return err instanceof Error ? err.message : 'Unable to save to browser storage';
  }
}

function moveItem<T extends { id: string }>(items: T[], id: string, direction: -1 | 1): T[] {
  const index = items.findIndex((item) => item.id === id);
  const target = index + direction;
  if (index === -1 || target < 0 || target >= items.length) return items;
  const copy = [...items];
  const currentItem = copy[index];
  const targetItem = copy[target];
  if (!currentItem || !targetItem) return items;
  copy[index] = targetItem;
  copy[target] = currentItem;
  return copy;
}

function cloneWithNewIds(doc: ResumeDocument, title: string): ResumeDocument {
  return {
    ...structuredClone(doc),
    id: createId(),
    title,
    updatedAt: new Date().toISOString(),
    experience: doc.experience.map((e) => ({ ...e, id: createId(), details: [...e.details] })),
    education: doc.education.map((e) => ({ ...e, id: createId() })),
    skills: doc.skills.map((s) => ({ ...s, id: createId() })),
    projects: doc.projects.map((p) => ({ ...p, id: createId() })),
    certifications: doc.certifications.map((c) => ({ ...c, id: createId() })),
    languages: doc.languages.map((l) => ({ ...l, id: createId() })),
  };
}

const seed = readInitialWorkspace();

export const useResumeStore = create<ResumeStoreState>((set, get) => {
  const commit = (updater: (state: ResumeStoreState) => Partial<ResumeStoreState>) => {
    set((state) => {
      const partial = updater(state);
      const next = {
        resumes: partial.resumes ?? state.resumes,
        activeResumeId: partial.activeResumeId ?? state.activeResumeId,
        uiLang: partial.uiLang ?? state.uiLang,
        theme: partial.theme ?? state.theme,
      };
      const storageError = persistWorkspace(next);
      return { ...partial, storageError };
    });
  };

  const updateActive = (mutator: (doc: ResumeDocument) => ResumeDocument) => {
    commit((state) => ({
      resumes: state.resumes.map((doc) =>
        doc.id === state.activeResumeId
          ? { ...mutator(doc), updatedAt: new Date().toISOString() }
          : doc,
      ),
    }));
  };

  return {
    resumes: seed.resumes,
    activeResumeId: seed.activeResumeId,
    uiLang: seed.uiLang,
    theme: seed.theme,
    storageError: null,

    setUiLang: (uiLang) => commit(() => ({ uiLang })),
    toggleTheme: () => commit((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
    setTheme: (theme) => commit(() => ({ theme })),
    clearStorageError: () => set({ storageError: null }),

    selectResume: (id) => {
      const exists = get().resumes.some((r) => r.id === id);
      if (exists) {
        commit(() => ({ activeResumeId: id }));
      }
    },

    createResume: (preset, customTitle) => {
      const lang = get().uiLang;
      let doc: ResumeDocument;
      if (preset === 'sample-en') {
        doc = createSampleEnglishResume();
      } else if (preset === 'sample-th') {
        doc = createSampleThaiResume();
      } else {
        doc = createBlankResume(customTitle ?? '', lang);
      }
      if (customTitle && customTitle.trim()) {
        doc = { ...doc, title: customTitle.trim() };
      }
      commit((s) => ({
        resumes: [doc, ...s.resumes],
        activeResumeId: doc.id,
      }));
      return doc.id;
    },

    importResume: (resume) => {
      const normalized: ResumeDocument = {
        ...resume,
        id: createId(),
        updatedAt: new Date().toISOString(),
      };
      commit((s) => ({
        resumes: [normalized, ...s.resumes],
        activeResumeId: normalized.id,
      }));
      return normalized.id;
    },

    renameResume: (id, newTitle) => {
      const trimmed = newTitle.trim();
      if (!trimmed) return;
      commit((s) => ({
        resumes: s.resumes.map((doc) =>
          doc.id === id ? { ...doc, title: trimmed, updatedAt: new Date().toISOString() } : doc,
        ),
      }));
    },

    duplicateResume: (id) => {
      const source = get().resumes.find((r) => r.id === id);
      if (!source) return null;
      const copy = cloneWithNewIds(source, `${source.title} (Copy)`);
      commit((s) => ({
        resumes: [copy, ...s.resumes],
        activeResumeId: copy.id,
      }));
      return copy.id;
    },

    deleteResume: (id) => {
      commit((s) => {
        const remaining = s.resumes.filter((r) => r.id !== id);
        if (remaining.length === 0) {
          const blank = createBlankResume(
            s.uiLang === 'th' ? 'เรซูเม่ใหม่' : 'Untitled Resume',
            s.uiLang,
          );
          return { resumes: [blank], activeResumeId: blank.id };
        }
        const nextActive =
          s.activeResumeId === id ? remaining[0]!.id : s.activeResumeId;
        return { resumes: remaining, activeResumeId: nextActive };
      });
    },

    clearAllData: () => {
      const initial = createInitialSamples();
      commit(() => initial);
    },

    updatePersonalField: (field, value) =>
      updateActive((doc) => ({
        ...doc,
        personal: { ...doc.personal, [field]: value },
      })),

    updateProfileImage: (dataUrl) =>
      updateActive((doc) => ({
        ...doc,
        personal: { ...doc.personal, profileImage: dataUrl },
      })),

    updateContactField: (field, value) =>
      updateActive((doc) => ({
        ...doc,
        personal: {
          ...doc.personal,
          contact: { ...doc.personal.contact, [field]: value },
        },
      })),

    toggleVisibility: (key) =>
      updateActive((doc) => ({
        ...doc,
        visibility: { ...doc.visibility, [key]: !doc.visibility[key] },
      })),

    addExperience: () =>
      updateActive((doc) => ({
        ...doc,
        experience: [
          ...doc.experience,
          { id: createId(), jobTitle: '', company: '', period: '', details: [''] },
        ],
      })),

    updateExperience: (id, patch) =>
      updateActive((doc) => ({
        ...doc,
        experience: doc.experience.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      })),

    removeExperience: (id) =>
      updateActive((doc) => ({
        ...doc,
        experience: doc.experience.filter((item) => item.id !== id),
      })),

    moveExperience: (id, direction) =>
      updateActive((doc) => ({
        ...doc,
        experience: moveItem(doc.experience, id, direction),
      })),

    addExperienceBullet: (expId) =>
      updateActive((doc) => ({
        ...doc,
        experience: doc.experience.map((item) =>
          item.id === expId ? { ...item, details: [...item.details, ''] } : item,
        ),
      })),

    updateExperienceBullet: (expId, bulletIndex, value) =>
      updateActive((doc) => ({
        ...doc,
        experience: doc.experience.map((item) => {
          if (item.id !== expId) return item;
          const next = [...item.details];
          next[bulletIndex] = value;
          return { ...item, details: next };
        }),
      })),

    removeExperienceBullet: (expId, bulletIndex) =>
      updateActive((doc) => ({
        ...doc,
        experience: doc.experience.map((item) => {
          if (item.id !== expId) return item;
          return { ...item, details: item.details.filter((_, i) => i !== bulletIndex) };
        }),
      })),

    addEducation: () =>
      updateActive((doc) => ({
        ...doc,
        education: [
          ...doc.education,
          { id: createId(), degree: '', institution: '', period: '', gpax: '' },
        ],
      })),

    updateEducation: (id, patch) =>
      updateActive((doc) => ({
        ...doc,
        education: doc.education.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      })),

    removeEducation: (id) =>
      updateActive((doc) => ({
        ...doc,
        education: doc.education.filter((item) => item.id !== id),
      })),

    moveEducation: (id, direction) =>
      updateActive((doc) => ({
        ...doc,
        education: moveItem(doc.education, id, direction),
      })),

    addSkill: () =>
      updateActive((doc) => ({
        ...doc,
        skills: [...doc.skills, { id: createId(), category: '', items: '' }],
      })),

    updateSkill: (id, patch) =>
      updateActive((doc) => ({
        ...doc,
        skills: doc.skills.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      })),

    removeSkill: (id) =>
      updateActive((doc) => ({
        ...doc,
        skills: doc.skills.filter((item) => item.id !== id),
      })),

    moveSkill: (id, direction) =>
      updateActive((doc) => ({
        ...doc,
        skills: moveItem(doc.skills, id, direction),
      })),

    addProject: () =>
      updateActive((doc) => ({
        ...doc,
        projects: [
          ...doc.projects,
          { id: createId(), name: '', role: '', period: '', url: '', description: '' },
        ],
      })),

    updateProject: (id, patch) =>
      updateActive((doc) => ({
        ...doc,
        projects: doc.projects.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      })),

    removeProject: (id) =>
      updateActive((doc) => ({
        ...doc,
        projects: doc.projects.filter((item) => item.id !== id),
      })),

    moveProject: (id, direction) =>
      updateActive((doc) => ({
        ...doc,
        projects: moveItem(doc.projects, id, direction),
      })),

    addCertification: () =>
      updateActive((doc) => ({
        ...doc,
        certifications: [
          ...doc.certifications,
          { id: createId(), name: '', issuer: '', year: '' },
        ],
      })),

    updateCertification: (id, patch) =>
      updateActive((doc) => ({
        ...doc,
        certifications: doc.certifications.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      })),

    removeCertification: (id) =>
      updateActive((doc) => ({
        ...doc,
        certifications: doc.certifications.filter((item) => item.id !== id),
      })),

    moveCertification: (id, direction) =>
      updateActive((doc) => ({
        ...doc,
        certifications: moveItem(doc.certifications, id, direction),
      })),

    addLanguage: () =>
      updateActive((doc) => ({
        ...doc,
        languages: [...doc.languages, { id: createId(), name: '', proficiency: '' }],
      })),

    updateLanguage: (id, patch) =>
      updateActive((doc) => ({
        ...doc,
        languages: doc.languages.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      })),

    removeLanguage: (id) =>
      updateActive((doc) => ({
        ...doc,
        languages: doc.languages.filter((item) => item.id !== id),
      })),

    moveLanguage: (id, direction) =>
      updateActive((doc) => ({
        ...doc,
        languages: moveItem(doc.languages, id, direction),
      })),

    setTemplate: (template) =>
      updateActive((doc) => ({
        ...doc,
        styling: { ...doc.styling, template },
      })),

    setPrimaryColor: (primaryColor) =>
      updateActive((doc) => ({
        ...doc,
        styling: { ...doc.styling, primaryColor },
      })),

    setFontFamily: (fontFamily) =>
      updateActive((doc) => ({
        ...doc,
        styling: { ...doc.styling, fontFamily },
      })),

    setFontSizeTier: (fontSize) =>
      updateActive((doc) => {
        const nextCustomSizes = { ...doc.styling.customSizes };
        delete nextCustomSizes[doc.styling.template];
        return {
          ...doc,
          styling: { ...doc.styling, fontSize, customSizes: nextCustomSizes },
        };
      }),

    setMarginTier: (margins) =>
      updateActive((doc) => {
        const nextCustomGaps = { ...doc.styling.customGaps };
        delete nextCustomGaps[doc.styling.template];
        return {
          ...doc,
          styling: { ...doc.styling, margins, customGaps: nextCustomGaps },
        };
      }),

    setSectionLanguage: (sectionLanguage) =>
      updateActive((doc) => ({
        ...doc,
        styling: { ...doc.styling, sectionLanguage },
      })),

    setProfileImageSize: (profileImageSize) =>
      updateActive((doc) => {
        if (profileImageSize === undefined) {
          const rest = { ...doc.styling };
          delete rest.profileImageSize;
          return { ...doc, styling: rest };
        }
        const clamped = Math.max(40, Math.min(250, Math.round(profileImageSize)));
        return { ...doc, styling: { ...doc.styling, profileImageSize: clamped } };
      }),

    setCustomSize: (key, value) =>
      updateActive((doc) => {
        const current = resolveTemplateSizes(doc.styling);
        const clamped =
          key === 'expLineHeight'
            ? Math.max(1, Math.min(3, Math.round(value * 10) / 10))
            : Math.max(5, Math.min(120, Math.round(value * 10) / 10));
        return {
          ...doc,
          styling: {
            ...doc.styling,
            customSizes: {
              ...doc.styling.customSizes,
              [doc.styling.template]: { ...current, [key]: clamped },
            },
          },
        };
      }),

    setCustomGap: (key, value) =>
      updateActive((doc) => {
        const current = resolveTemplateGaps(doc.styling);
        const clamped = Math.max(0, Math.min(150, Math.round(value * 10) / 10));
        return {
          ...doc,
          styling: {
            ...doc.styling,
            customGaps: {
              ...doc.styling.customGaps,
              [doc.styling.template]: { ...current, [key]: clamped },
            },
          },
        };
      }),

    resetCustomSizes: () =>
      updateActive((doc) => {
        const nextCustomSizes = { ...doc.styling.customSizes };
        delete nextCustomSizes[doc.styling.template];
        return {
          ...doc,
          styling: {
            ...doc.styling,
            customSizes: nextCustomSizes,
            primaryColor: TEMPLATE_METADATA[doc.styling.template].defaultAccent,
          },
        };
      }),

    resetCustomGaps: () =>
      updateActive((doc) => {
        const nextCustomGaps = { ...doc.styling.customGaps };
        delete nextCustomGaps[doc.styling.template];
        return {
          ...doc,
          styling: { ...doc.styling, customGaps: nextCustomGaps },
        };
      }),
  };
});
