import { describe, expect, it } from 'vitest';
import { sanitizeFilename } from '../utils/filename';

describe('sanitizeFilename', () => {
  it('preserves Thai Unicode characters and replaces spaces with underscores', () => {
    expect(sanitizeFilename('ตัวอย่าง นามสมมติ')).toBe('ตัวอย่าง_นามสมมติ');
  });

  it('strips unsafe filesystem characters', () => {
    expect(sanitizeFilename('Sample/Candidate:Resume*?<>|2026')).toBe('Sample_Candidate_Resume_2026');
  });

  it('falls back when title contains only stripped characters or whitespace', () => {
    expect(sanitizeFilename('   ///   ')).toBe('resucraft-resume');
    expect(sanitizeFilename('', 'custom')).toBe('custom');
  });

  it('caps excessively long titles at 80 characters', () => {
    const result = sanitizeFilename('a'.repeat(120));
    expect(result.length).toBeLessThanOrEqual(80);
  });
});
