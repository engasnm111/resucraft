import { describe, expect, it } from 'vitest';
import sampleEnJson from '../../docs/samples/sample-en.resume.json';
import sampleThJson from '../../docs/samples/sample-th.resume.json';
import { createSampleEnglishResume } from '../data/presets';
import { createResumeBundle, parseResumeJson } from '../utils/importExport';

describe('resume schema & import/export', () => {
  it('round-trips a v2 ResuCraft bundle cleanly', () => {
    const original = createSampleEnglishResume();
    const bundle = createResumeBundle(original);
    const result = parseResumeJson(JSON.stringify(bundle));

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.migratedFromV1).toBe(false);
    expect(result.resume.title).toBe(original.title);
    expect(result.resume.personal.name).toBe(original.personal.name);
    expect(result.resume.experience).toHaveLength(original.experience.length);
    expect(result.resume.projects).toHaveLength(original.projects.length);
    expect(result.resume.certifications).toHaveLength(original.certifications.length);
    expect(result.resume.languages).toHaveLength(original.languages.length);
  });

  it('rejects malformed JSON syntax', () => {
    const result = parseResumeJson('{ invalid json');
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.code).toBe('INVALID_JSON');
  });

  it('rejects valid JSON that does not match resume schema', () => {
    const result = parseResumeJson(JSON.stringify({ hello: 'world' }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.code).toBe('INVALID_SCHEMA');
  });

  it('migrates a legacy v1 snake_case resume envelope seamlessly', () => {
    const legacy = {
      title: 'Legacy Thai CV',
      resume_data: {
        name: 'ผู้สมัคร ตัวอย่าง',
        job_title: 'Backend Developer',
        summary: 'Experienced API developer',
        profile_image: 'profile_123.jpg',
        contact: {
          phone: '081-000-0000',
          email: 'sample.legacy@example.com',
        },
        experience: [
          {
            job_title: 'Developer',
            company: 'Example Co.',
            period: '2022 - 2025',
            details: ['Built REST APIs'],
          },
        ],
        education: [
          {
            degree: 'B.Sc. CS',
            institution: 'Example Univ',
            period: '2018 - 2022',
            gpax: '3.50',
          },
        ],
        skills: [{ category: 'Languages', items: 'TypeScript, Go' }],
        visibility: { profile_image: false, job_title: true, phone: false },
        styling: {
          template: 'tech-emerald',
          primary_color: '#0369a1',
          font_family: 'Sarabun',
          font_size: 'small',
          margins: 'compact',
          profile_image_size: 130,
        },
      },
    };

    const result = parseResumeJson(JSON.stringify(legacy));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.migratedFromV1).toBe(true);
    expect(result.resume.title).toBe('Legacy Thai CV');
    expect(result.resume.personal.name).toBe('ผู้สมัคร ตัวอย่าง');
    expect(result.resume.personal.jobTitle).toBe('Backend Developer');
    // Server-relative filenames cannot be resolved offline and are dropped safely
    expect(result.resume.personal.profileImage).toBeNull();
    expect(result.resume.visibility.profileImage).toBe(false);
    expect(result.resume.visibility.phone).toBe(false);
    expect(result.resume.styling.template).toBe('tech-emerald');
    expect(result.resume.styling.primaryColor).toBe('#0369a1');
    expect(result.resume.styling.fontFamily).toBe('Sarabun');
    expect(result.resume.styling.sectionLanguage).toBe('th');
    expect(result.resume.styling.profileImageSize).toBe(130);
    expect(result.resume.experience[0]?.id).toBeTruthy();
  });

  it('validates checked-in sample .resume.json files from docs/samples/', () => {
    const samples = [
      { label: 'docs/samples/sample-en.resume.json', data: sampleEnJson },
      { label: 'docs/samples/sample-th.resume.json', data: sampleThJson },
    ];
    for (const sample of samples) {
      const result = parseResumeJson(JSON.stringify(sample.data));
      expect(result.ok, `Expected ${sample.label} to parse cleanly`).toBe(true);
      if (!result.ok) return;
      expect(result.migratedFromV1).toBe(false);
      expect(result.resume.experience.length).toBeGreaterThan(0);
      expect(result.resume.education.length).toBeGreaterThan(0);
      expect(result.resume.skills.length).toBeGreaterThan(0);
      expect(result.resume.projects.length).toBeGreaterThan(0);
      expect(result.resume.certifications.length).toBeGreaterThan(0);
      expect(result.resume.languages.length).toBeGreaterThan(0);
    }
  });
});
