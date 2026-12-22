import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useResumeStore } from '../store/useResumeStore';

describe('useResumeStore', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useResumeStore.getState().clearAllData();
    useResumeStore.getState().clearStorageError();
  });

  it('supports creating, renaming, duplicating, and isolating resume edits', () => {
    const initialId = useResumeStore.getState().activeResumeId;
    const createdId = useResumeStore.getState().createResume('blank', 'Backend CV');

    expect(useResumeStore.getState().activeResumeId).toBe(createdId);
    useResumeStore.getState().updatePersonalField('name', 'Taylor Morgan');
    useResumeStore.getState().renameResume(createdId, 'Backend Lead CV');

    const copyId = useResumeStore.getState().duplicateResume(createdId);
    expect(copyId).toBeTruthy();
    if (!copyId) return;

    useResumeStore.getState().updatePersonalField('name', 'Jordan Lee');

    const original = useResumeStore.getState().resumes.find((r) => r.id === createdId);
    const copy = useResumeStore.getState().resumes.find((r) => r.id === copyId);
    const seed = useResumeStore.getState().resumes.find((r) => r.id === initialId);

    expect(original?.title).toBe('Backend Lead CV');
    expect(original?.personal.name).toBe('Taylor Morgan');
    expect(copy?.personal.name).toBe('Jordan Lee');
    expect(seed?.personal.name).not.toBe('Taylor Morgan');
  });

  it('persists workspace updates to localStorage', () => {
    useResumeStore.getState().setUiLang('th');
    useResumeStore.getState().setTheme('light');

    const saved = window.localStorage.getItem('resucraft:workspace:v2');
    expect(saved).toBeTruthy();
    if (!saved) return;
    const parsed = JSON.parse(saved) as { uiLang: string; theme: string };
    expect(parsed.uiLang).toBe('th');
    expect(parsed.theme).toBe('light');
  });

  it('never drops to zero resumes when deleting the last one', () => {
    const ids = useResumeStore.getState().resumes.map((r) => r.id);
    for (const id of ids) {
      useResumeStore.getState().deleteResume(id);
    }
    expect(useResumeStore.getState().resumes.length).toBeGreaterThanOrEqual(1);
    expect(useResumeStore.getState().activeResumeId).toBe(
      useResumeStore.getState().resumes[0]?.id,
    );
  });

  it('captures QuotaExceededError gracefully without throwing', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    expect(() => {
      useResumeStore.getState().updatePersonalField('summary', 'Updated text');
    }).not.toThrow();

    expect(useResumeStore.getState().storageError).toContain('QuotaExceededError');
    spy.mockRestore();
  });
});
